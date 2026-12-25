/**
 * @function codVen() - responsável por buscar o codven do usuário solicitante
 * @returns {String} - codven 
 */
function codVen(){
    if($("#matriculaSolicitante").val() != ''){
        let matSol = treatMat($("#matriculaSolicitante").val());
        if(matSol){
            let cst1 = DatasetFactory.createConstraint('CHAPA', matSol,matSol, ConstraintType.MUST);
            let ret = DatasetFactory.getDataset('ds_TVEN', null, [cst1], null);
            if(!jQuery.isEmptyObject(ret.values)){
                if(ret.values.length == 1){
                    return ret.values[0].CODVEN;
                }else if(ret.values.length > 1){
                    //Caso retorne mais de um vínculo de vendedor- Exibir modal para seleção
                    console.log('retornou mais de um vinculo de vendedor');
                }

            }else{
                toast('Erro!', 'Não foi possível encontrar a matrícula do solicitante', 'danger');        
            }
        }
        
    }else{
        toast('Erro!', 'Não foi possível encontrar a matrícula do solicitante', 'danger');
    }
    
}
/**
 * @function treatMat() - Aux de codven() - responsável por transformar o formato da matricula.
 * @param {String} mat em formato de 4, 6 ou 8 dígitos
 * @returns {String} mat em formato de 8 dígitos
 */
function treatMat(mat){
    if(undefined !== mat){
        if(mat.length == 4){
            return '0000'+mat;    
        }else if(mat.length == 6){
            return '00'+mat; 
        }else if(mat.length > 6){
            if(mat.indexOf('pe') != -1 || mat.indexOf('PE') != -1){
                treatMat(mat.split('pe')[1]);
            }else{
                toast('ERRO!', 'Confira o formato da matrícula do solicitante: '+mat, 'danger');
                return false;
            }
        }
    }
}//codVen()


/** 
 * @function callGerarMovs() - Responsável por receber a chamada do botão e realizar a geração dos movimentos
 * @author {Jean Varlet}
 */
function callGerarMovs(){
    if($("#dvDetalhesMov").children().length){
        $("#dvDetalhesMov").children().remove();    
    }
    $("#dvDetalhesMov").fadeIn();
    var _conteudo = JSON.parse($("#conteudoFinal").val());
    let _codcfo = _conteudo.codcfo;
    let dataEntrega = _conteudo.dataEntrega;
    let _ret = _conteudo.cotacao;
    let  xmlItensRateios = fnTitmmov( _ret ); 
    if(fnTitmmov( _ret )){
        showLoading('#dvDetalhesMov', 'show', 'Gerando movimentos...');
        setTimeout(function(){
            if(geraMovimento(_codcfo, dataEntrega, xmlItensRateios)){
                showLoading('#dvDetalhesMov', 'hide', 'Gerando movimentos...');
                //parseObs();// Salva observações inseridas --
            }
        },300)
        $("#dvDetalhesMov").append(
            '<h4 class="pMovimento" style="padding-top:20px;">Movimentos Gerados:  </h4>' );
   
    }else{ // Caso nenhuma cotação selecionada
        toast('Atenção!', 'Você deve selecionar uma proposta vencedora', 'warning');
    }
    
}
/** 
 * @function fnTitmmov(produtos) - Recebe o JSON de produtos para geração de duas áreas do xml produtos e rateios
 * @author {Jean Varlet}
 * @param {JSON} - produtos
*/
function fnTitmmov( produtos ){
    let titmov = '';
    if(produtos.length){
    	var _cotVenc = JSON.parse($("#cotacaoVencedora").val());
    	
        for(let p = 0; p < produtos.length; p++){
            var _IDPRD = produtos[p].idProduto;
            var _QUANTIDADE = produtos[p].quantidade;
            var tamanho = _cotVenc.cgc != undefined ? _cotVenc.cgc.length : 0;
            var _PRECOUNITARIO = floatReais(addPercent(produtos[p].valor, 20, tamanho));
            var _NSEQITMMOV = p + 1;
            var _xmlItemMov = `<TITMMOV><IDMOV>-1</IDMOV>
                               <CODCOLIGADA>1</CODCOLIGADA>
                               <NSEQITMMOV>${_NSEQITMMOV}</NSEQITMMOV>
                               <IDPRD>${_IDPRD}</IDPRD>
                               <QUANTIDADE>${_QUANTIDADE}</QUANTIDADE>
                               <PRECOUNITARIO>${parseFloat(_PRECOUNITARIO).toFixed(2).toString().replace('.',',')}</PRECOUNITARIO>
                               <CODUND>UN</CODUND>
                               </TITMMOV>`;
            let rateios = '';
            if(produtos[p].rateios.length){
                for(let r = 0; r < produtos[p].rateios.length; r++){
                    var  _CODCCUSTO = produtos[p].rateios[r][0].toString().split(',')[0].trim();
                    var _RAT = produtos[p].rateios[r][0].toString().split(',')[1].trim();
                    var _valor = retornaValorRatMov(_PRECOUNITARIO, _QUANTIDADE, _RAT)
                    var _xmlRateio = `<TITMMOVRATCCU>
                                        <CODCOLIGADA>1</CODCOLIGADA>
                                        <IDMOV>-1</IDMOV>
                                        <NSEQITMMOV>${_NSEQITMMOV}</NSEQITMMOV>
                                        <CODCCUSTO>${_CODCCUSTO}</CODCCUSTO>
                                        <VALOR>${parseFloat(_valor).toFixed(2).toString().replace('.',',')}</VALOR>
                                        <IDMOVRATCCU>-1</IDMOVRATCCU>
                                    </TITMMOVRATCCU>`;
                     rateios += _xmlRateio;
                }
            }
            titmov = _xmlItemMov + rateios;
        }
    }else{
        return false;
    }
    var saida = titmov;
    console.log(saida);
    return saida; 
}
function retornaValorRatMov(preco, qtd, rateio){
    console.log('preco '+ preco + ' qtd '+ qtd + ' rateio '+ rateio)
    let _total = parseFloat(preco * qtd);
    let _scale = _total/100;
    let _liq = _scale * rateio;
    return _liq;
}
function geraMovimento( CODCFO, DATAENTREGA,  xmlItensRateios ){
    let CODCOLIGADA = "1";
    let IDMOV = "-1"; // adicionar condicional - se novo movimento ou nao
    let CODTMV = "1.1.09";
    let CODFILIAL = "1";
    let CODCOLCFO = 1;
    let DATAEMISSAO = moment().format("YYYY-MM-DD"); 
    let DATASAIDA = moment().format("YYYY-MM-DD"); 
    let DATAEXTRA1 = moment().format("YYYY-MM-DD");
    let DATAMOVIMENTO = moment().format("YYYY-MM-DD");
    let VALORDESC = 0; 
    let CODLOC = "01";
    let CODCOLCXA = 1;
    let CODCXA = "041";
   // let CODCPG = "007"; Jean Varlet 05/04/2021 - 
    let CODCPG = "007";
    //let CODTB1FLX = ""; // preenchido no dataset - 
    let CODTB2FLX = "02";
    let PERCENTUALDESC = 0;
    let SEGUNDONUMERO = 0;
    let HISTORICOCURTO = "Fluig: ID " + $("#nrSolicitacao").val() + ". Movimento gerado através de uma solicitação de Compras por Mapa Comparativo";
    let CHAVEORIGEM = "Fluig-2021-"+$("#nrSolicitacao").val(); 
    let CODTB1FAT = "03.01.04";
    let NSEQITMMOV = "1";
    let IDPRD = ""; //Será retornado do JSON por item de compra
    let CODCCUSTO;
    let QUANTIDADE = "";//Quantidade  por produto
    let PRECOUNITARIO = "";//Valor unitário por produto
    let CODUND = "UN"; 
    let IDMOVRATCCU = -1;
    let CODVEN = codVen();
    var citens = new Array();
    if($(`#movimentosGerados`).val() != ''  &&  $(`#movimentosGerados`).val() != '0'){
        IDMOV = $(`#movimentosGerados`).val();     
    }
	citens.push(DatasetFactory.createConstraint("CODCOLIGADA", CODCOLIGADA, CODCOLIGADA, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("IDMOV", IDMOV, IDMOV, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODTMV", CODTMV, CODTMV, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODCOLCFO", CODCOLCFO, CODCOLCFO, ConstraintType.MUST));		
    citens.push(DatasetFactory.createConstraint("CODCFO", CODCFO, CODCFO, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("DATAEMISSAO", DATAEMISSAO, DATAEMISSAO, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("DATASAIDA", DATASAIDA, DATASAIDA, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("DATAMOVIMENTO", DATAMOVIMENTO, DATAMOVIMENTO, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("DATAENTREGA", moment(DATAENTREGA, "DD/MM/YYYY").format("YYYY-MM-DD"), moment(DATAENTREGA, "DD/MM/YYYY").format("YYYY-MM-DD"), ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("VALORDESC", VALORDESC, VALORDESC, ConstraintType.MUST)); //new
    citens.push(DatasetFactory.createConstraint("CODLOC", CODLOC, CODLOC, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODCOLCXA", CODCOLCXA, CODCOLCXA, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODCXA", CODCXA, CODCXA, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODCPG", CODCPG, CODCPG, ConstraintType.MUST));
   // citens.push(DatasetFactory.createConstraint("CODTB1FLX", CODTB1FLX, CODTB1FLX, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODTB2FLX", CODTB2FLX, CODTB2FLX, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("PERCENTUALDESC", PERCENTUALDESC, PERCENTUALDESC, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("SEGUNDONUMERO", SEGUNDONUMERO, SEGUNDONUMERO, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("HISTORICOCURTO", HISTORICOCURTO, HISTORICOCURTO, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODVEN", CODVEN, CODVEN, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODFILIAL", CODFILIAL, CODFILIAL, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CHAVEORIGEM", CHAVEORIGEM, CHAVEORIGEM, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("xmlItensRateios", xmlItensRateios.trim(), xmlItensRateios.trim(), ConstraintType.MUST));			
	console.log(citens);
	var dts = DatasetFactory.getDataset("ds_insere_mov_compras_diretas", null, citens, null); 				
	if(dts){
        if(dts.values[0].Result.toString().split(';')[0] == 1){
            $(".pMovimento").text('Movimento Gerado com sucesso. Código do movimento gerado: ' + dts.values[0].Result.split(';')[1]);
            toast('Sucesso!', 'Movimento Gerado com Sucesso', 'success');
            $("#dvDetalhesMov").append( '<div class="alert alert-success" role="alert">Movimento Gerado com Sucesso</div>' );
            $("#movimentosGerados").val(dts.values[0].Result.split(';')[1]) 
            $("#divBtnEnviar").show() ;     
        }else{
            $(".pMovimento").text('Ocorreu um problema ao gerar o movimento. Mensagem retornada: ' + dts.values[0].Result);  
            toast('Erro!', 'Não foi possível Gerar o movimento.', 'danger');  
            $("#dvDetalhesMov").append('<div class="alert alert-danger" role="alert">Não foi possível Gerar o movimento.</div>');
        }
        return true;
    } 	
} 

function callGerarMovsOC(){
    if($("#dvDetalhesOrdemCompra").children().length){
        $("#dvDetalhesOrdemCompra").children().remove();    
    }
    $("#dvDetalhesOrdemCompra").fadeIn();
    var _conteudo = JSON.parse($("#conteudoFinal").val());
    let _codcfo = _conteudo.codcfo;
    let dataEntrega = _conteudo.dataEntrega;
    let _ret = _conteudo.cotacao;
    let  xmlItensRateios = fnTitmmov( _ret ); 
    if(fnTitmmov( _ret )){
        showLoading('#dvDetalhesOrdemCompra', 'show', 'Gerando Ordem de Compra...');
        setTimeout(function(){
            if(geraMovimentoOC(_codcfo, dataEntrega, xmlItensRateios)){
                showLoading('#dvDetalhesOrdemCompra', 'hide', 'Gerando Ordem de Compra...');
                //parseObs();// Salva observações inseridas --
            }
        },300)
        $("#dvDetalhesOrdemCompra").append(
            '<h4 class="pMovimentoOC" style="padding-top:20px;">Ordens de Compras Geradas:  </h4>' );
   
    }else{ // Caso nenhuma cotação selecionada
        toast('Atenção!', 'Você deve selecionar uma proposta vencedora', 'warning');
    }
}

function geraMovimentoOC(CODCFO, DATAENTREGA,  xmlItensRateios ){
    let CODCOLIGADA = "1";
    let IDMOV = "-1"; // adicionar condicional - se novo movimento ou nao
    let CODTMV = "";
    let CODFILIAL = "1";
    let CODCOLCFO = 1;
    let DATAEMISSAO = moment().format("YYYY-MM-DD"); 
    let DATASAIDA = moment().format("YYYY-MM-DD"); 
    let DATAEXTRA1 = moment().format("YYYY-MM-DD");
    let DATAMOVIMENTO = moment().format("YYYY-MM-DD");
    let VALORDESC = 0; 
    let CODLOC = "01";
    let CODCOLCXA = 1;
    let CODCXA = "041";
   // let CODCPG = "007"; Jean Varlet 05/04/2021 - 
    let CODCPG = "007";
    //let CODTB1FLX = ""; // preenchido no dataset - 
    let CODTB2FLX = "02";
    let PERCENTUALDESC = 0;
    let SEGUNDONUMERO = 0;
    let HISTORICOCURTO = "Fluig: ID " + $("#nrSolicitacao").val() + ". Movimento gerado através de uma solicitação de Compras por Mapa Comparativo";
    let CHAVEORIGEM = "Fluig-2021-"+$("#nrSolicitacao").val(); 
    let CODTB1FAT = "03.01.04";
    let NSEQITMMOV = "1";
    let IDPRD = ""; //Será retornado do JSON por item de compra
    let CODCCUSTO;
    let QUANTIDADE = "";//Quantidade  por produto
    let PRECOUNITARIO = "";//Valor unitário por produto
    let CODUND = "UN"; 
    let IDMOVRATCCU = -1;
    let CODVEN = codVen();
    var citens = new Array();
    if($(`#ordensCompraGeradas`).val() != ''  &&  $(`#ordensCompraGeradas`).val() != '0'){
        IDMOV = $(`#ordensCompraGeradas`).val();     
    }
    
    if($('#tipoMovimentoOC').val() == "ordemCompra"){
    	CODTMV = $('#tipoMovimentosOC').val();
    }else{
    	CODTMV = $('#tipoMovimentoFinal').val();
    }
    
	citens.push(DatasetFactory.createConstraint("CODCOLIGADA", CODCOLIGADA, CODCOLIGADA, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("IDMOV", IDMOV, IDMOV, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODTMV", CODTMV, CODTMV, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODCOLCFO", CODCOLCFO, CODCOLCFO, ConstraintType.MUST));		
    citens.push(DatasetFactory.createConstraint("CODCFO", CODCFO, CODCFO, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("DATAEMISSAO", DATAEMISSAO, DATAEMISSAO, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("DATASAIDA", DATASAIDA, DATASAIDA, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("DATAMOVIMENTO", DATAMOVIMENTO, DATAMOVIMENTO, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("DATAENTREGA", moment(DATAENTREGA, "DD/MM/YYYY").format("YYYY-MM-DD"), moment(DATAENTREGA, "DD/MM/YYYY").format("YYYY-MM-DD"), ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("VALORDESC", VALORDESC, VALORDESC, ConstraintType.MUST)); //new
    citens.push(DatasetFactory.createConstraint("CODLOC", CODLOC, CODLOC, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODCOLCXA", CODCOLCXA, CODCOLCXA, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODCXA", CODCXA, CODCXA, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODCPG", CODCPG, CODCPG, ConstraintType.MUST));
   // citens.push(DatasetFactory.createConstraint("CODTB1FLX", CODTB1FLX, CODTB1FLX, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODTB2FLX", CODTB2FLX, CODTB2FLX, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("PERCENTUALDESC", PERCENTUALDESC, PERCENTUALDESC, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("SEGUNDONUMERO", SEGUNDONUMERO, SEGUNDONUMERO, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("HISTORICOCURTO", HISTORICOCURTO, HISTORICOCURTO, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODVEN", CODVEN, CODVEN, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CODFILIAL", CODFILIAL, CODFILIAL, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("CHAVEORIGEM", CHAVEORIGEM, CHAVEORIGEM, ConstraintType.MUST));
    citens.push(DatasetFactory.createConstraint("xmlItensRateios", xmlItensRateios.trim(), xmlItensRateios.trim(), ConstraintType.MUST));			
	console.log(citens);
	var dts = DatasetFactory.getDataset("ds_insere_mov_compras_diretas", null, citens, null); 				
	if(dts){
        if(dts.values[0].Result.toString().split(';')[0] == 1){
            $(".pMovimentoOC").text('Ordem de Compra Gerada com sucesso. Código da ordem de compra gerada: ' + dts.values[0].Result.split(';')[1]);
            toast('Sucesso!', 'Ordem de Compra Gerada com Sucesso', 'success');
            $("#dvDetalhesOrdemCompra").append( '<div class="alert alert-success" role="alert">Ordem de Compra Gerada com Sucesso</div>' );
            $("#ordensCompraGeradas").val(dts.values[0].Result.split(';')[1]) 
            $("#divBtnEnviar").show() ;     
        }else{
            $(".pMovimentoOC").text('Ocorreu um problema ao gerar o movimento. Mensagem retornada: ' + dts.values[0].Result);  
            toast('Erro!', 'Não foi possível Gerar o movimento.', 'danger');  
            $("#dvDetalhesOrdemCompra").append('<div class="alert alert-danger" role="alert">Não foi possível Gerar a ordem de compra.</div>');
        }
        return true;
    } 	
}