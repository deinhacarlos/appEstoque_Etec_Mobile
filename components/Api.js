const API_URL = 'https://apiestoque.webapptech.site/api/produtos/';
import { Alert } from 'react-native';

export const fetchProdutos = async (setRegistros) => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Erro ao buscar os produtos');
        }
        const dados = await response.json();
        console.log('Produtos recebidos da API:', dados);
        setRegistros(dados.data);
    } catch (error) {
        console.error('Erro ao buscar um produto:', error);
        throw error;
    }
};

export const createProdutos = async (produtoData) => {
    try {
        const response = await fetch('https://apiestoque.webapptech.site/api/produtos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(produtoData),
        });

        // Verifica se a API retornou status 204 (sem conteúdo)
        if (response.status === 204) {
            Alert.alert('Sucesso!', 'Cadastro realizado com sucesso!');
            return {}; // Retorna um objeto vazio para evitar erro
        }

        // Caso a API retorne conteúdo, tentamos converter para JSON
        const textResponse = await response.text();
        console.log('Resposta bruta da API:', textResponse);

        let responseData;
        try {
            responseData = JSON.parse(textResponse);
        } catch (error) {
            console.warn('A resposta não é um JSON válido.');
            responseData = null;
        }

        if (!response.ok || !responseData) {
            throw new Error(responseData?.message || 'Erro desconhecido na API');
        }

        return responseData;
    } catch (error) {
        console.error('Erro ao cadastrar o produto:', error.message);
        Alert.alert('Erro ao cadastrar', `Detalhes: ${error.message}`);
        return null;
    }
};

export const deleteProdutos = async (produtoId, setRegistros) => {
    try {
        const response = await fetch(`https://apiestoque.webapptech.site/api/produtos/${produtoId}`, {
            method: 'DELETE',
        });

        // Verifica se a requisição teve sucesso
        if (response.ok) {
            const responseData = await response.json();
            Alert.alert('Sucesso!', responseData.message || 'Produto excluído com sucesso.');

            // Se foi fornecido um setRegistros, atualiza a lista local
            if (typeof setRegistros === 'function') {
                setRegistros(prevRegistros => {
                    const novaLista = prevRegistros.filter(produto => produto.id !== produtoId);
                    console.log('Nova lista de produtos:', novaLista);
                    return novaLista;
                });
            }
        } else {
            // Erro de resposta HTTP (ex: 400, 404, 500)
            let mensagemErro = 'Erro desconhecido ao excluir o produto.';

            try {
                const texto = await response.text();
                const erroJson = JSON.parse(texto);
                mensagemErro = erroJson?.message || mensagemErro;
            } catch (e) {
                console.warn('Resposta de erro não era JSON válido');
            }

            throw new Error(mensagemErro);
        }
    } catch (error) {
        console.error('Erro ao excluir o produto:', error);
        Alert.alert('Erro ao excluir', `Detalhes: ${error.message}`);
    }
};

export const updateProdutos = async (produtoId, updatedData) => { 
    try {
        const response = await fetch(`https://apiestoque.webapptech.site/api/produtos/${produtoId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedData),
        });

        console.log('Dados enviados:', updatedData);

        if (response.status === 200) {
      
            return true;
        } else {
        
            const textResponse = await response.text();
            let responseData;
            try {
                responseData = JSON.parse(textResponse);
            } catch (error) {
                console.warn('Resposta de erro não era um JSON válido.');
                responseData = null;
            }

           
            throw new Error(responseData?.message || 'Erro desconhecido ao atualizar o produto.');
        }
    } catch (error) {
        console.error('Erro ao atualizar os produtos:', error.message);
       
        throw error; 
    }
    
    return false;
};