/** 
 * @function saveProdutos() - Percorre os itens de compra da solicitação, realiza a  conversão em formato JSON e salva no campo conteudoRateios. 
 * @author {Jean Varlet}
 */
function saveProdutos(){
    let qtdProds = $(".quantidade", $(".item:visible")).length; //qtd de itens de compra solicitados---
    let produto = [];
    let _qtdrows = 0;
    let perc = [];
    
    adjustTrs();
    $(".item:visible").each(function(){
        var _posy = $('.dvSelNatureza', $(this)).attr("id").split('dv')[1]; // posicao do item de compra
        let arrRateios = [];
       _qtdrows = $("tr", $("#bodyRateiostbl___"+_posy)).length; // rows de rateios por item de compra ---> ok
       console.log('Exec -> y -> _posy-> '+ _posy)
       for(let x = 0; x < _qtdrows; x++){//percore os rateios de cada item de compra
           var _posx = x + 1;
           var objRateios = {
               "produto": _posy,
               "ordenacao": _posx,
               "unidade": $(".unidadeTbl", $("#trRateiotbl___"+_posy+"___"+_posx)).text(),
               "projeto": $(".projetoTbl", $("#trRateiotbl___"+_posy+"___"+_posx)).text(),
               "acao": $(".acaoTbl", $("#trRateiotbl___"+_posy+"___"+_posx)).text(),
               "codUnidade": $(".codUnidadeTbl", $("#trRateiotbl___"+_posy+"___"+_posx)).text(),
               "percentual": $(".percentualTbl", $("#trRateiotbl___"+_posy+"___"+_posx)).text(),
               "valor": $(".valItemTblRat", $("#trRateiotbl___"+_posy+"___"+_posx)).text()
               
           }
           arrRateios.push(objRateios);	
       }    
       var _produto = $("#produtoRm___"+ _posy).val();
       var _idProd = $("#idProduto___"+ _posy).val();
       var _codProd = $("#codProduto___"+ _posy).val();
       var _tituloCad = $("#tituloProd___"+ _posy).val();
       var _espec = $("#especificacao___"+ _posy).val();
       var _valAprox = $("#valCustoAproxItem___"+ _posy).val();
       var _qtdItem = $("#quantidade___"+ _posy).val();
       var _cadastrarProd = 'nao';
       var _naturezaProd = '';
       if($("#naturezaProdSel___"+_posy).val() != ''){
           _naturezaProd = $("#naturezaProdSel___"+_posy).val(); 
       }else{
           _naturezaProd = $("#naturezaProd___"+_posy).val(); 
       }
       var _naturezaAno = $("#naturezaAno___"+_posy).val();
       var _naturezaCod = $("#naturezaCod___"+_posy).val();
       var _naturezaSald = $("#naturezaSald___"+_posy).val();
       var _naturezaSaldDisp = $("#naturezaSaldDisp___"+_posy).val();
       var _tituloCadastrar = '';
       if($("#nomeCadastrar___"+_posy).is(":visible") && $("#nomeCadastrar___"+_posy).val() != ''){
           _tituloCadastrar =$("#nomeCadastrar___"+_posy).val();
           _cadastrarProd = 'sim';
       }
       var  objProduto = {
           "ordem": _posy,
           "produto": _produto,
           "cadastrar": _cadastrarProd,
           "tituloCadastrar": _tituloCadastrar,
           "idProduto": _idProd,
           "titulo": _tituloCad,
           "produto": _produto,
           "especificacao": _espec,
           "valorAproximado": _valAprox,
           "quantidade": _qtdItem,
           "natureza": _naturezaProd,
           "anoNatureza": _naturezaAno,
           "codNatureza": _naturezaCod,
           "saldoNatureza": _naturezaSald,
           "naturezaSaldDisp": _naturezaSaldDisp,
           "rateios": arrRateios
       }
       if($("#obsItem___"+_posy).val() == ''){
           objProduto.obs = 'none';
       }else{
           objProduto.obs = $("#obsItem___"+_posy).val();
       }
       
       var somaPerc = 0;   
       
       if(arrRateios.length > 0){
    	   for(var i=0; i < arrRateios.length; i++){
    		   somaPerc += parseInt(arrRateios[i].percentual);
    	   }
    	   console.log(somaPerc);
       }
       
       if(somaPerc == 100){
    	   perc.push(true);
       }
       else{
    	   perc.push(false);
       }
       
       produto.push(objProduto)
    })
 
    if(perc.indexOf(false) != -1){
 	   toast('Atenção!', 'Percentual do Projeto & Ação tem que ser igual a 100.', 'warning');
 	   return false;
    }
    else{    
	    $("#conteudoRateios").val(JSON.stringify(produto));
		if($("#conteudoRateios").val() != ''){
			return true;	
		}else{
			return false;
		}
    }
}

/**
 * @function adjustTrs() - Ajusta os ids dos trs da etapa 12
 */
function adjustTrs(){
    var counter = 0;
    $(`.bodyRateiostbl:visible`).each(function(){
        
        let _pos = $(this).attr("id").split('___')[1];
        for(var i = 0; i < $('tr', $(`#bodyRateiostbl___${_pos}`)).length; i++){
            var counter = i + 1;
            $('tr', $(`#bodyRateiostbl___${_pos}`))[i].id = `trRateiotbl___${_pos}___${counter}`;
        }
        
    })
   
   
}
/** 
 * @function saveCotacoes() - Ao terminar o input de cotações na etapa 2 do processo - Percorre os itens de cotações na etapa 5  da solicitação, realiza a conversão em formato JSON e salva no campo conteudoCotacoes. 
 * @author {Jean Varlet}
 */
 function saveCotacoes(){
    let arrFornecedores = [];
    var _ordem = 0;
    if($(".entradaCotacao").length){// Checa se existe entradas de cotações -> 
        $(".entradaCotacao").each(function(){
            var _posf = $(this).attr("id").split('___')[1];
            var qtItensCot = $("tr:visible", $("#itensCompCot___"+_posf)).length;
            var arrPropostas = [];
            _ordem += 1;
            if($("tr:visible", $("#itensCompCot___"+_posf)).length){
                for( let p = 0; p < qtItensCot; p++){
                    var _posp = p + 1;
                    var _possuiItem;
                    var _motivo;
                    var _qtdItens, _valorUnit, _tituloItem, _qtdDesejada, _idProd;
                
                    if(!$("#itemDispCot___"+_posf+"___"+_posp).is(":checked")){//Checa se o fornecedor possui o item
                        _possuiItem = 'nao';
                        _motivo = $("#motivoIndCot___"+_posf+"___"+_posp).val();
                        _qtdItens = 0;
                        _valorUnit = 0;
                        _idProd = $("#idprod___"+_posf+"___"+_posp).text();
                        _tituloItem = $("#tituloItem___"+_posf+"___"+_posp).text();
                        _qtdDesejada = $("#qtdItem___"+_posf+"___"+_posp).text();

                    }else{

                        _possuiItem = 'sim'; 
                        _motivo = 'none';  
                        _qtdItens = $("#qtdItemCot___"+_posf+"___"+_posp).val();   
                        _valorUnit = $("#valItemCot___"+_posf+"___"+_posp).val(); 
                        _idProd = $("#idprod___"+_posf+"___"+_posp).text();    
                        _tituloItem = $("#tituloItem___"+_posf+"___"+_posp).text();  
                        _qtdDesejada = $("#qtdItem___"+_posf+"___"+_posp).text();  

                    }

                    var objItensProp = {
                        "disponivel": _possuiItem,
                        "motivo": _motivo,
                        "quantidade": _qtdItens,
                        "preco":_valorUnit,
                        "titulo": _tituloItem,
                        "qtdDesejada": _qtdDesejada,
                        "idProduto": _idProd
                    }
                    arrPropostas.push(objItensProp)
                }    
            } else{
                console.log('Não retornou produtos para essa cotação');
            }
            var  objFornecedor = {
                "ordem": _ordem,
                "cnpj" : $("#selCNPJForn___"+_posf).val(),
                "codcfo" : $("#codcfo___"+_posf).val(),
                "razao" : $("#razaoForn___"+_posf).val(),
                "fantasia" : $("#fantasiaForn___"+_posf).val(),
                "proposta" : 'none',
                "entrega" : $("input", $("#EntPrevisCot___"+_posf)).val(),
                "valorTotal" : $("#valTotCot___"+_posf).val(),
                
                "cotacao": arrPropostas
            }

             if(objFornecedor.cnpj.length == 18){
                objFornecedor.cnd = [{"situacao": $("#cndSit___"+_posf).text().split(':')[1], "validade": $("#cndVal___"+_posf).text().split(':')[1]}];
                objFornecedor.fgts = [{"situacao": $("#fgtsSit___"+_posf).text().split(':')[1], "validade": $("#fgtsVal___"+_posf).text().split(':')[1]}];
            }else{
                objFornecedor.cnd = "isento";
                objFornecedor.fgts = "isento";
            }
            if($("#obscotacoes___"+_posf).val() == ''){
                objFornecedor.obsCotacao = 'none';
            }else{
                objFornecedor.obsCotacao = $("#obscotacoes___"+_posf).val();
            }
            arrFornecedores.push(objFornecedor);
        });
        let qtdcotacoes = $(".entradaCotacao").length;
        
      
        $("#conteudoCotacao").val(JSON.stringify(arrFornecedores));
        //Checar -> Não está desabilitando os selects de itens indisponíveis ->
        disableEntradasCot();

        return true;
           
    }
    // Quando não possui itens de cotação/ Fornecedores selecionados --
    else{

        toast('Atenção!', 'Você não inseriu nenhuma cotação!', 'warning');
        return false;

    }
}

// Gera último JSON --- 

function parseItensFinal(){
    let fornecedor;
    if($(`#tipoMovimento`).val() === 'fornecedor'){// Cotação por fornecedor ---
        $(".selFornMapa").each(function(){
            let _selId = $(this).attr("id");
            console.log('_selId->'+_selId)
            if($("#"+_selId).is(":checked") ){
                console.log('Forn sel')
                fornecedor = $("#cnpjForn___"+_selId.split('___')[1]).text();
                
                var _cotacao = JSON.parse($("#conteudoCotacao").val());
                var _codcfo, _dataEntrega;
                var _arrItensCor = [];
                for(let i = 0; i < _cotacao.length; i++){
                    
                    if(_cotacao[i].cnpj == fornecedor){
                        _codcfo = retCodCfo(fornecedor);
                        _dataEntrega = _cotacao[i].entrega;
                       
                        for(let p = 0; p < _cotacao[i].cotacao.length; p++){
                            var _tempObj = {
                                "idProduto":_cotacao[i].cotacao[p].idProduto,
                                "quantidade": _cotacao[i].cotacao[p].quantidade,
                                "valor": _cotacao[i].cotacao[p].preco,
                                "rateios": parseRateiosFinal(_cotacao[i].cotacao[p].idProduto)
                            }
                            _arrItensCor.push(_tempObj) //Produtos ---
                        }        
                    }
                }
                //Fim primeiro for->
                var _objF = {
                    "codcfo": _codcfo,
                    "dataEntrega":  _dataEntrega,
                    "cotacao":_arrItensCor
                } 
                console.log(_objF) ;
                $("#conteudoFinal").val(JSON.stringify(_objF));
                return true;           
            }
        })
    }
    if($(`#tipoMovimento`).val() === 'item'){ // Cotação por item de compra ---
        $(".selItemMapa").each(function(){

        });    
    }
}
function retCodCfo(cnpj){
    let cst1 = DatasetFactory.createConstraint('CGCCFO', cnpj, cnpj, ConstraintType.MUST);
    let _ret = DatasetFactory.getDataset('dsClienteRM2', null, [cst1], null);
    if(!jQuery.isEmptyObject(_ret.values)){
        return _ret.values[0].CODCFO;
    }
}

function parseRateiosFinal(idProduto){
    var _arrRateios = [];
    var _rateios = JSON.parse($("#conteudoRateios").val());
    for(let r = 0; r < _rateios.length; r++){
        if(_rateios[r].idProduto == idProduto){
           
            for(let cc = 0; cc < _rateios[r].rateios.length; cc++){
                var _temp = [[_rateios[r].rateios[cc].codUnidade, _rateios[r].rateios[cc].percentual]]
                _arrRateios.push(_temp)
                    
            }    
        }    
    }
    return _arrRateios;
}

/**
 * @function parseObs() - realiza o parse das observações inseridas na etapa 2 do processo após selecionar a cotação vencedora
 * @author {Jean Varlet}
 */
parseObs = () => {
    if($(`#registros`).children().length){
        let _tempArr = [];
        for(var i = 0; i < $(`#registros`).children().length; i++ ){
            pos = i + 1;
            var _tempObj = {
                ordem: $(`#obs_${pos}`).val(),
                select: $(`#selObs_${pos}`).val(),
                text: $(`#textObs_${pos}`).val()
            }
            _tempArr.push(_tempObj);
        }
        $(`#obsJSON`).val(JSON.stringify(_tempArr));
    }
    
}


/**
 * @function selecionaPorFornecedor() - responsável por checar o tipo de seleção vencedora foi por fornecedor - aux de cotacaoSelecionada()
 * @returns {Boolean}
 */
function selecionadaPorFornecedor(){
    let saida = false;
     $(".selFornMapa").each(function(){
        let _selId = $(this).attr("id");
        console.log('_selId->'+_selId);
        if($("#"+_selId).is(":checked")){
            saida = true;   
        }
    })
    return saida;
}
/**
 * @function selecionadaPorItem() - responsável por checar o tipo de seleção vencedora  foi por item - aux de cotacaoSelecionada()
 * @returns {Boolean}
 */
function selecionadaPorItem(){
    let saida = false;
    $(".selItemMapa").each(function(){
        let _selId = $(this).attr("id");
        console.log('_selId->'+_selId);
        if($("#"+_selId).is(":checked")){
            saida = true;   
        }
    })
    return saida;
}
/**
 * @function cotacaoSelecionada() - checa o tipo de vencedora (por item ou fornecedor) e salva os dados básicos em #cotacaoVencedora em JSON
 */
function cotacaoSelecionada(){
    let fornecedor, objDados;
    
    if(selecionadaPorFornecedor()){
    	console.log('fornecedor');
        $(".selFornMapa").each(function(){
            let _selId = $(this).attr("id");
            
            if($("#"+_selId).is(":checked")){
                fornecedor = $("#cnpjForn___"+_selId.split('___')[1]).text();
                objDados = {
                    tipo: 'fornecedor',
                    codcfo: retCodCfo(fornecedor),
                    cgc: fornecedor
                }
                console.log(objDados);
                $(`#cotacaoVencedora`).val(JSON.stringify(objDados)); 
            }
        })    
    }else{//.selItemMapa
        if(selecionadaPorItem()){
        	console.log('item');
            objDados = {tipo: 'item'};
            let arrSelecionados = []
            $(".selItemMapa").each(function(){
                let _selId = $(this).attr("id");
                console.log('_selId->'+_selId);
                if($("#"+_selId).is(":checked")){
                    var p = $(this).attr("id").split('___')[1]
                    arrSelecionados.push({codproduto: $(`#codProd___${p}`).val(), codcfo: retCodCfo($(`#fornCnpj___${p}`).val())});           
                }
            })
            objDados.itens = arrSelecionados;
            console.log(objDados);
            $(`#cotacaoVencedora`).val(JSON.stringify(objDados));  
        }else{
            toast('Atenção!', 'Para prosseguir é necessário selecionar uma cotação.', 'warning')

        }        
    }
     
}