/**
 * @function naturezaField () - Responsável por inicializar o campo de seleção manula de naturezas 
 * @author {Jean Varlet}
 * @param {String} CODNATUREZA 
 * @param {Int} posicao 
 */
function naturezaField(CODNATUREZA, posicao){
	let parametro = paramNaturezas();
	
    let urlRest = "/api/public/ecm/dataset/search?datasetId=" + parametro + "&searchField=DESCRICAO&";
    autocompleteAcao = FLUIGC.autocomplete('#naturezaProd___'+posicao, {
        highlight: true,
        minLength: 0,
        hint: true,
        searchTimeout: 100,
        type: 'tagAutocomplete',
        name: 'naturezaProd___'+posicao,
        tagClass: 'tag-warning',
        maxTags: 1,
        allowDuplicates: false,
        displayKey: 'DESCRICAO',
        source: {
            url: urlRest,
            patternKey: "searchValue",
            offset: 0,
            limit: 100,
            limitKey: 'limit',
            root: "content"
        },
        tagMaxWidth: 500,
    }, function (err, data){
        if (err) {
            
        } else {
            
        }
    });
    autocompleteAcao.on('fluig.autocomplete.itemAdded', function (result){
        $("#naturezaAno___"+posicao).val(result.item.ANO);
        $("#naturezaCod___"+posicao).val(result.item.CODTB1FAT);
        $("#naturezaSald___"+posicao).val(parseFloat(result.item.VALORLIQUIDO).toFixed(2).toString());
        
        //Conta baseada nos 44 mil. Valor está fixado. Caso o consumo seja maior que 44 mil será exibido valor negativo mesmo.
        var saldoDisponivel = 44000 - parseFloat(result.item.VALORLIQUIDO).toFixed(2);        
        $("#naturezaSaldDisp___"+posicao).val(parseFloat(saldoDisponivel).toFixed(2).toString());
    });
}
/**
 * @function selNaturezaItem() - Responsável por retornar o título da natureza para um item selecionado pelo usuário
 * @author {Jean Varlet}
 * @param {String} CODTB1FAT 
 * @param {Int} posicao 
 */
function selNaturezaItem(CODTB1FAT, posicao){
	let parametro = paramNaturezas();
	let retorno = DatasetFactory.getDataset(parametro, null, null, null);
    //let retorno = DatasetFactory.getDataset('ds_VW_VALOR_NATUREZA', null, null, null);
    let encontrado = false;
    if(!jQuery.isEmptyObject(retorno.values)){
        if(retorno.values.length){
            for(let i = 0; i < retorno.values.length; i++){
                if(CODTB1FAT == retorno.values[i].CODTB1FAT){
                    encontrado = true;
                     $("#naturezaProdSel___"+posicao).val(retorno.values[i].DESCRICAO);  
                     $("#naturezaAno___"+posicao).val(retorno.values[i].ANO);
                     $("#naturezaCod___"+posicao).val(retorno.values[i].CODTB1FAT);
                     $("#naturezaSald___"+posicao).val(parseFloat(retorno.values[i].VALORLIQUIDO).toFixed(2).toString().replace('.',',')); 
                     $("#naturezaProdSel___"+posicao).prop("readonly", true);
                     if(!parseFloat(retorno.values[i].VALORLIQUIDO).toFixed(2) > 0){
                        toast('Atenção!', 'A natureza orçamentária para o item selecionada não possui recursos.', 'danger');
                        $("#dv"+posicao).css("background-color", "Coral");
                        $("#dv"+posicao).css("color", "white");
                     }else{
                        $("#dv"+posicao).css("background-color", "white");
                        $("#dv"+posicao).css("color", "black");
                     }   
                }
            }
            if(!encontrado){
                toast('Atenção!', `O Código ${CODTB1FAT} não foi encontrado na view de natureza de produtos`, 'warning');
            }
            return encontrado;
        }      
    }else{
        toast('Erro!', 'Não foi possível consultar naturezas na base do RM, entre em contato com a TI', 'danger');
    }
}
// Validador de naturezas saldos
var itensCompra = [];
function mapaNaturezas(){
    let _categorias = [];
    let _parsed = JSON.parse($("#conteudoRateios").val());
    if(_parsed.length){
        for(let c = 0; c < _parsed.length; c++){
             _categorias.push(_parsed[c].codNatureza);
        }
        _categorias = _categorias.filter(function(test, i){
            return _categorias.indexOf(test) === i;
        })
        for(let cat = 0; cat < _categorias.length; cat++){//percorre as categorias (naturezas)
            var _temp = [];
            for(let i = 0; i < _parsed.length; i ++){// percorre os produtos 
                var codNat = _parsed[i].codNatureza;
                var saldNat = _parsed[i].saldoNatureza;
                var idProd = _parsed[i].idProduto;
                var nomProd = _parsed[i].titulo;
                var _qtd = _parsed[i].quantidade;
                if(codNat == _categorias[i]){
                    var _obj = {
                        "codigoNatureza": codNat,
                        "saldoNatureza": saldNat,
                        "idProduto": idProd,
                        "titulo": nomProd,
                        "quantidade": _qtd
                    }
                    _temp.push(_obj)    
                }
                itensCompra.push(_temp);

            }

        }
        
    }

}

/**
 * @function paramNaturezas() - responsável por retornar o tipo de controle das naturezas de despesas paramtrizado no GESCON
 * @returns {String}
 */
const paramNaturezas = () =>{
    let r = DatasetFactory.getDataset('ds_PARAM_NATUREZAS_GESCON', null, null, null);
    if(!jQuery.isEmptyObject(r.values)){
        let retorno = r.values[0].data;
        if(retorno === 'ANALITICO'){
            return 'ds_VW_VALOR_NATUREZA';
        }
        if(retorno === 'SINTETICO'){
            return 'ds_VW_VALOR_NATUREZA_SINTETICA';
        }
    }

}