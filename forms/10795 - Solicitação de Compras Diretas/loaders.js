/**
 * @function loadDesktop() scripts referentes a visão para desktop
 * @param {Int} atividade 
 * @param {Int} matricula 
 * @param {String} modo 
 * @param {Boolean} isMobile 
 * @param {Int} rootFolder 
 */
function loadDesktop(atividade, matricula, modo, isMobile, rootFolder){
	if(modo == "ADD" || modo == "MOD"){
		$("#enviarbtn").click(function(){//Atribui ação de envio para o botão Enviar personalizado -> 
			enviarAction(atividade);
		});
		fnDadosInteracao(atividade, isMobile);	
		if(atividade == "0" || atividade == "4"){
			callCreateId().then(createFolderStructure(rootFolder));	//Cria a pasta principal que receberá os uploads de documentos na solicitação
			formatFieldReais('valorOrcamentoGer');
		}
		if(atividade == "5") {//Analise UABS --
			
			FLUIGC.switcher.disable('#projAcUABS');
			FLUIGC.switcher.disable('#saldoUABS');		
		}
		if(atividade == "12"){//Primeira etapa de ajustes de solcitação
			
			formatFieldReais('valorOrcamentoGer');
			setTimeout(function(){
				adjustIds2();	
			},1000)
			
			
		}
		if(atividade == "18"){//Gerente Unidade avalia valor excedente 
			
		}
		if(atividade == "25"){
			
			$("#decisaoAnalUABS").val('ajustar');	
		}
		if(atividade == "29") {//Ajuste UABS --
			
			FLUIGC.switcher.disable('#projAcUABS');
			FLUIGC.switcher.disable('#saldoUABS');
			
		}
		if(atividade == "32"){ //DAF - 
					
		}
		if(atividade == "38"){
			callCreateId().then(createFolderStructure(rootFolder));	//Cria a pasta principal que receberá os uploads de documentos na solicitação
		}
		if(atividade == "40"){
			
		}
		loadComportamentos(modo, atividade);
		retornaSolsAssinaturas(atividade, $("#nrSolicitacao").val());
		if(atividade > 5 && atividade != 18 && atividade != 12 ){
			function loadMaps(atividade){
				return new Promise((resolves, rejects)=>{
					resolves(parseCotacoesMapa(atividade))
					rejects(console.log('Erro ao executar Promise'));
				})
			}
			parseCotByPrice();
			loadMaps(atividade)
				.then(parseCotacoesMapa(atividade))
					.then(navMapasCompras(atividade))
						.then(disableSelections(atividade))
							.then( correctIds(atividade))
								.then(fillObs(atividade))
									.then(fnDadosSolicitacao($("#nrSolicitacao").val(), atividade ))
										.then(parseItensRateios(atividade))
											.then(enableSelections(atividade))
		}
		if(atividade == 5 || atividade == 12){
			correctIds(atividade);
			
			fnDadosSolicitacao($("#nrSolicitacao").val(), atividade )
			setTimeout(function(){
				parseItensRateios(atividade)		
			},500)
		}
	}
	showNrSolicitacao(atividade);
	showAnexos(atividade);
	viewMode(modo, atividade); //Modo de visualização do form
}
/**
 * @function fnDadosSolicitacao() - Resposável por exibir os dados da solicitação nas etapas do processo que sejam posteriores a etapa inicial. 
 * @author {Jean Varlet}
 * @param {int} nrSolicitacao 
 * @param {int} etapa 
 */
 function fnDadosSolicitacao(nrSolicitacao, etapa ){
    let cst1 = DatasetFactory.createConstraint('nrSolicitacao', nrSolicitacao, nrSolicitacao, ConstraintType.MUST);
    let retorno = DatasetFactory.getDataset('ds_compras_diretas_v1', null, [cst1], null);
    if(!jQuery.isEmptyObject(retorno.values) && etapa > 4){
            var ret = retorno.values[0];
			fnAvalSels(etapa, ret.informouOrcPrevisto, ret.valorOrcamentoGer, ret.informouValPrevisto, ret.valorEstimativaGer); //1 
            fnControlBtnsItens(etapa, ret.anexarProposta); //2
            fnSwitchsUABS(etapa, ret.conteudoRateios, ret.orcamentodisp, ret.valorEstimativaGer, ret.valorOrcamentoGer  );//3
            $("#pNomSol").text(ret.nomeSolicitante);
            if(ret.unidadeSolicitante != '' && ret.unidadeSolicitante != undefined && ret.unidadeSolicitante != null){
                 $("#pNomUnd").text(ret.unidadeSolicitante);        
            }else{
                 $("#pNomUnd").text('Não retornada');
            }
            if(ret.analistaResponsavel != '' && ret.analistaResponsavel != undefined && ret.analistaResponsavel != null){
                $("#dvAnalistaResp").fadeIn();
                $("#pNomResp").text(ret.analistaResponsavel);    
			}
			if(ret.eventoSWh == 'sim'){
				$("#dvVinculoEvnto").fadeIn();
				$("#pNomEvento").text(ret.selEventoZoom);
			}
			if($("#justifica15dias").val() != '' && $("#solNoPrazo15").val() == 'nao'){
				var _justificativa = $("#justifica15dias").val();
				$("#dvAlertSol").fadeIn();
				$("#dvAlertSol").append('<div class="alert alert-warning" role="alert">A solicitação foi realizada fora do prazo de 7 dias úteis.</div>');
				$("#dvAlertSol").append(
					'<div class="row">'+
					'	<div class="col-sm-12 col-md-12">'+
					'		<h4>Justificativa:<h4>'+
					'		<p style="color:#2E66B7;">'+_justificativa+'</p>'+
					'	</div>'+
					'</div><!--row-->'
				);		
			}else if( $("#solNoPrazo15").val() == 'sim'){
				$("#dvAlertSol").fadeIn();
				$("#dvAlertSol").append('<div class="alert alert-success" role="alert">A solicitação foi realizada dentro do prazo de 7 dias úteis.</div>')	
			}
            $("#pdtEntrega").text(ret.dataEntrega);
            $("#pDiasEntr").text(fnAvalDataEntrega(ret.dataSolicitacao, ret.dataEntrega));
    }else{
        toast('Erro!', 'Não foi possível retornar os dados dessa solicitação', 'danger');
    }
	$("p",$("#dvAnalAssUABS")).css("color", "#2E66B7;");
	$("#divBtnEnviar").show();
}
/**
 * @function fnAvalSels() - 
 * @param {*} etapa 
 * @param {*} orcamento 
 * @param {*} valorOrcamento 
 * @param {*} estimativa 
 * @param {*} valorEstimativa 
 */
 function fnAvalSels(etapa, orcamento, valorOrcamento, estimativa, valorEstimativa){
	console.log(`${red}fnAvalSels()-> orcamento-> ${orcamento} | valorOrcamento-> ${valorOrcamento} | estimativa-> ${estimativa} | valorEstimativa-> ${valorEstimativa}`);
    if(orcamento == 'sim'){ $("#orcDisponivelUABS").text(valorOrcamento);}
    else{$("#orcDisponivelUABS").text('Não informado'); }
    if(estimativa == 'sim'){$("#estCustoUABS").text(valorEstimativa);}
	else{ $("#estCustoUABS").text('Não informada');  }  
}
/**
 * @function fnControlBtnsItens() -
 * @param {*} etapa 
 * @param {*} anexado 
 */
function fnControlBtnsItens(etapa, anexado){
    if(etapa != 0 && etapa != 4 && etapa != 12 && etapa != 5){
		$("#additens").prop("disabled", true);
        $(".btnAddProjAc").each(function(){ $(this).prop("disabled", true);});	
    }else if(etapa == 5){//Considera se o projeto e ação já foi adicionado na etapa inicial do processo
        if(anexado == 'sim'){ $("#dvAnexos").fadeIn();}
        if(solNoPrazo15 == 'nao'){// Caso fora do prazo de 15 dias previos, exibe caixa informando situação
            $("#dvAlertaPrazo").fadeIn();
		}		
    }
}
/** 
 * @function fnAvalDataEntrega()  - Compara a data de entrega desejada e data da realização da solicitação
 * @author {Jean Varlet}
 * @param {Date} -> dataSolicitacao -> data da realizaçao da solicitação
 * @param {Date} -> dataEntrega -> data estipulada para a entrega da compra
 */
 function fnAvalDataEntrega(dataSolicitacao, dataEntrega){
    let _hoje = moment();
    let _dtSol = moment(dataSolicitacao, "DD/MM/YYYY");    
    let _dtEnt = moment(dataEntrega, "DD/MM/YYYY");
    let saida;
    if(moment(_hoje).isAfter(dataEntrega)){ saida = `Solicitação vencida em ${_dtEnt.diff(_hoje, 'days')} dias úteis`; }
	else{saida = `Em ${_dtEnt.diff(_hoje, 'days')} dias úteis`;    }
    return saida;
}
/**
 * @function parseItensRateios() - responsável pela leitura dos itens de rateios salvos no JSON do form
 * @param {Int} atividade
 */
function parseItensRateios(atividade){
    let _obj;
    if($("#conteudoRateios").val() != '' && atividade > 4){
        _obj = JSON.parse($("#conteudoRateios").val());
        if(_obj.length){
            for(var i = 0; i < _obj.length; i++){
				var posicao = i +1;
                if($("tr",$("#bodyRateiostbl___"+posicao)).length){
                    $("tr",$("#bodyRateiostbl___"+posicao)).remove();    
				}
				$("#addProjAcao___"+posicao).prop("disabled", true);
                if(_obj[i].rateios.length){
                    for(var r = 0; r < _obj[i].rateios.length; r++ ){
						if(atividade == 12){
							appendRateios(posicao, _obj[i].rateios[r].unidade, _obj[i].rateios[r].projeto, _obj[i].rateios[r].acao, _obj[i].rateios[r].percentual, _obj[i].rateios[r].valor, _obj[i].rateios[r].codUnidade, 'edit' );		
						}
						if(atividade != 12 ){
							appendRateios(posicao, _obj[i].rateios[r].unidade, _obj[i].rateios[r].projeto, _obj[i].rateios[r].acao, _obj[i].rateios[r].percentual, _obj[i].rateios[r].valor, _obj[i].rateios[r].codUnidade, 'show' );
						}
                            
                    }
                }
            }
        }
    }
}
/** 
 *@function parseItensCot() 16/09/2020 - Percorre os itens de compra (JSON) existentes no campo #conteudoRateios
* @author {Jean Varlet}
* @param {int} indexer -> posição de ordem do item de compra.
*/
function parseItensCot(indexer){
	let _obj;
	if($("#conteudoRateios").val() != ''){
		_obj = JSON.parse($("#conteudoRateios").val());
		if(_obj.length){
			for(var i = 0; i < _obj.length; i++){
				var _item = _obj[i];
				fnAppendItemCompra(indexer, i, _item.produto, _item.especificacao, _item.quantidade, _item.idProduto);
			}
		}	
	}else{
		toast('Erro!', ' O JSON de cotações está vazio!', 'danger');
	}
	setTimeout(function(){loadSwitchsCots('cotSwitchs');},300);
	setTimeout(function(){
		$(".valItemCot").click(function(){$(this).val('');});
		fnInciaCamposCot(indexer);		
	},500);	
}
/**
 * @function parseItensCot2() - percorre os itens de cotações cadastrados
 */
 function parseItensCot2(){
	let _obj;
	if($("#conteudoCotacao").val() != ''){
        if($("#dvCotacoesFilhos").children().length){
            $("#dvCotacoesFilhos").children().remove();    
        }
		_obj = JSON.parse($("#conteudoCotacao").val());
		if(_obj.length){
			for(var i = 0; i < _obj.length; i++){
				var _proposta = _obj[i];
                var _cotacoes = _proposta.cotacao;
				fnAppendCotacoes(_proposta.ordem, _proposta.cnpj, _proposta.razao,  _cotacoes,  _proposta.valorTotal, _proposta.entrega)
			}
		}	

	}else{
		toast('Erro!', ' O JSON que contém os dasdos das cotações está vazio!', 'danger');
	}	
}

/**
 * @function loadMobile() - Inicia scripts referentes a visão para mobile
 * @param {Int} atividade 
 * @param {Int} matricula 
 * @param {Boolean} modo 
 */
 function loadMobile(atividade, matricula, modo){	
	
	if(atividade == "18"){//Aprovação de saldo gerente
		loadSwitchs('swAprovGerente');
		hideDiv('dvGerarMovimentos');
		showDiv('gerenteValor');
		$('#gerenteValor').show()
		$("p", $("#tituloEtapa")).text('GERENTE AVALIA VALOR EXCEDENTE DE COMPRAS DIRETAS');
		textAprovGerente();
		$("#decisaoGerenteAprov").val('nao');
		toast('erro', 'Erro', 'danger')
	}
	
}