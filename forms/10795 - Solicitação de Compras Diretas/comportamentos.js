/** 
 * @function disableSelections(etapa) -> Desabilita os campos do tipo switch nas exibições das  cotações em todas as etapas diferentes da 32 DAF
 * @param {Int} -> etapa
 */
function disableSelections(etapa){
	if(etapa != 5 && etapa != 29){
		setTimeout(function(){
			$(".selFornMapa", $("#dvShowMapaForn")).each(function(){FLUIGC.switcher.disable("#"+$(this).attr("id"));});
			$(".selItemMapa", $("#mapadePrecos")).each(function(){FLUIGC.switcher.disable("#"+$(this).attr("id"));});	
		},200);		
	}
}	
/** 
 * @function enableSelections(etapa) -> Habilita os campos do tipo switch referente ao mapa de compras na etapa de ajusta UABS 29
 * @author {Jean Varlet}
 * @param {Int} -> etapa
 */
 function enableSelections(etapa){
	if(etapa == 29){
		setTimeout(function(){
			$(".selFornMapa", $("#dvShowMapaForn")).each(function(){FLUIGC.switcher.enable("#"+$(this).attr("id"));});
			$(".selItemMapa", $("#mapadePrecos")).each(function(){FLUIGC.switcher.enable("#"+$(this).attr("id"));});	
		},200);		
	}
}
/**
 * @function tituloEtapa() - retorna o título da etapa atual
 * @param {Int} - etapa
 */
 tituloEtapa = (etapa) =>{
	let _atvsObj = {
		atvs: [
			{
				atividade: 0,
				texto:'INÍCIO - SOLICITAR COMPRAS'
			},
			{
				atividade: 4,
				texto:'INÍCIO - SOLICITAR COMPRAS'
			},
			{
				atividade: 5,
				texto:'COMPRAS UABS'
			},
			{
				atividade: 12,
				texto:'AJUSTE DA SOLICITAÇÃO'
			},
			{
				atividade: 18,
				texto:'GERENTE AVALIA VALOR EXCEDENTE DE COMPRAS DIRETAS'
			},
			{
				atividade: 25,
				texto:'REVISÃO JURÍDICO'
			},
			{
				atividade: 29,
				texto:'AJUSTE UABS'
			},
			{
				atividade: 32,
				texto:'HOMOLOGAÇÃO - DAF'
			},
			{
				atividade: 36,
				texto:'ANÁLISE DE SOLICITAÇÃO DE COMPRAS DIRETAS - AJU '
			},
			{
				atividade: 38,
				texto:'ENVIO DE AF DE COMPRAS DIRETAS '
			},
			{
				atividade: 40,
				texto:'AGUARDANDO ASSINATURAS - AF'
			},
			{
				atividade: 65,
				texto:'GERAR MOVIMENTO'
			},
		]
	}
    var _titulo = _atvsObj.atvs.filter( a => a["atividade"] == etapa)
    return _titulo[0].texto;
    
}
/**
* @function showEtapaForm(atividade, modo) -  Exibe a DIV correta para a etapa atual da solicitação.
* @param {int} - ATIVIDADE_ATUAL
* @param {string} - modo: VIEW, MOD, ADD
 */
function showEtapaForm(atividade, modo){
	showHeader(isMobile);
	transformMenuBar(modo);
	if(modo == "MOD" || modo == "ADD"){
		//loadComportamentos(modo, atividade);
		showNaturezas(atividade);
		$("p", $("#tituloEtapa")).text(tituloEtapa(atividade));
		if(atividade == "0" || atividade == "4"){//Iníco - Solicitação de compras diretas - etapa 1 ---
			showDiv('inicio', 'spacerTemp');
			setTimeout(function(){hideDiv('itensSolicitacao');},300);	
		}
		if(atividade == "5"){
			hideDiv('additens', 'dvDataEntrega', 'solCadProdutos');
			showDiv('assistenteUABS', 'dvAnalAssUABS', 'itensSolicitacao', 'inicio', 'dadosSolicitante', 'dv1ajusteUABS', 'dvCancelUABS');	
		}
		if(atividade == "12"){ //Ajuste de solicitação
			hideDiv('dvGerarMovimentos', 'dvDetalhesMov');
			showDiv('inicio','itensSolicitacao', 'dvDataEntrega', 'dadosSolicitante','additens','dvDataEntrega', 'ajusteSolicitante', 'orcamentoDisp','dvAnexarProp', 'dvEvento', 'dvSelEvento' );
			$('#conteudoAjusUABS').text($('#descAjustUABS').val().toString());		
		}
		if(atividade == "18"){
			hideDiv('dvGerarMovimentos', 'solCadProdutos');
			showDiv('gerenteValor', 'divBtnEnviar');
			textAprovGerente();
		}
		if(atividade == "25"){
			showDiv('dvInsereCotacoes','analistaUABS', 'dadosSolicitante', 'inicio',  'assistenteUABS', 'dvAjustAnUABS', 'mapadePrecos', 'observacoes', 'addObs', 'itensSolicitacao' );
			hideDiv('additens', 'dvDataEntrega', 'dvCancelUABS', 'dvGerarMovimentos', 'dvDetalhesMov', 'solCadProdutos');
		}
		if(atividade == "29"){
			hideDiv('additens', 'dvDataEntrega', 'dvGerarMovimentos', 'solCadProdutos');
			showDiv('assistenteUABS', 'dvAnalAssUABS', 'itensSolicitacao', 'inicio', 'dadosSolicitante', 'dv1ajusteUABS', 'dvCancelUABS');	
		}
		if(atividade == "32"){
			showDiv('dvSwitchCancUABS', 'analiseDaf', 'inicio', 'dadosSolicitante', 'assistenteUABS', 'mapadePrecos', 'dvDAFSWAjuste', 'dvDAFAjuste');
			hideDiv('dvAjustAnUABS', 'additens', 'dvDataEntrega', 'dvInsereCotacoes', 'dvGerarMovimentos', 'dvDetalhesMov', 'solCadProdutos');
		}
		if(atividade == "36"){
			hideDiv('dvGerarMovimentos', 'solCadProdutos');
		}
		if(atividade == "38"){
			showDiv('inicio','dadosSolicitante','mapadePrecos','enviaAFForn', 'enviarAf', 'gerarAf');
			hideDiv('dvDataEntrega','dvInsereCotacoes', 'dvGerarMovimentos', 'addObs', 'solCadProdutos');
		}
		if(atividade == "40"){
			showDiv(/*'aguardaAssinaturas',*/'inicio','dadosSolicitante','mapadePrecos');
			hideDiv('dvDataEntrega','dvInsereCotacoes', 'dvGerarMovimentos', 'addObs', 'solCadProdutos');
			setTimeout(function(){$(".delete").remove();},2000);
		}		
		if(atividade == "65"){
			showDiv('dvInsereCotacoes', 'dadosSolicitante', 'dvGerarMovimentos', 'inicio',  'assistenteUABS', 'dvAjustAnUABS', 'mapadePrecos', 'itensSolicitacao' );
			hideDiv('additens', 'dvDataEntrega', 'dvCancelUABS', 'addObs', 'analistaUABS', 'divBtnEnviar', 'observacoes', 'solCadProdutos');
		}
		cabecalhoSolicitacao(atividade);
		//if(atividade > 5 && atividade != 12){
		if(atividade >= 36 && atividade != 65){
			setTimeout(function(){
				hideDiv('dvGerarMovimentos');
				$("#dvDetalhesMov").fadeIn();
				$("#dvDetalhesMov").append(`<h4><strong style="color:#2E66B7;" >Movimentos gerados: </strong> ${$("#movimentosGerados").val()}</h4>`)
			},1500)	
		}
		
	}
	
}
/**
 * @function clickDayEvent() - aux de eventCalendar() - captura a data selecionada e valída a seleção
 */
const clickDayEvent = () =>{
	console.log('clickDayEvent -> ')
	let hoje = moment(FLUIGC.calendar.formatDate(new Date(),"DD/MM/YYYY"), "DD/MM/YYYY");
	let data = moment($("input", $("#dataEntrega")).val(), "DD/MM/YYYY");
	console.log(`data selecionada -> ${data.format("DD/MM/YYYY")} e hoje -> ${hoje.format("DD/MM/YYYY")} `)
	if(data.isAfter(hoje)){
		if(moment().weekdayCalc(hoje.format("MM/DD/YYYY"),data.format("MM/DD/YYYY"),[1,2,3,4,5]) >= 7){
			$("#solNoPrazo15").val('sim');
			showAlertPrazo('', 'hide');
			$("#dataEntrega").removeClass('has-error');
			$("#dvjustifica15dias").fadeOut();
			showAddItens('sim');
		}else{
			toast('Atenção!', "A data de entrega informada é menor que 7 dias úteis.", "warning");
			$("#solNoPrazo15").val('nao');
			showAlertPrazo('less15days', 'show');
			$("#dataEntrega").removeClass('has-error');
			$("#dvjustifica15dias").fadeIn();
			showAddItens('nao');
		}
	}else if(data.isSame(hoje, 'day')){
		toast('Atenção!', "Não é permitido solicitar para compras para o mesmo dia.", "warning");    
		showAlertPrazo('sameDay', 'show');
		$("#solNoPrazo15").val('nao');
		$("#dataEntrega").addClass('has-error');
		showAddItens('nao');
	}else{
		toast('Erro!', 'A data de entrega não pode ser anterior ao dia atual', 'warning');
		$("input", $("#dataEntrega")).val('');
		$("#dataEntrega").addClass('has-error');
		$("#dvjustifica15dias").fadeOut();
		showAlertPrazo('invalid', 'show');
		$("#solNoPrazo15").val('invalida');
   }	
   $("#spacerTemp").hide();	
}
/**
 * @function addCalendarEvents() - adiciona eventos personalizados ao component de calendário do FLUIG
 */
const addCalendarEvents = () =>{
	console.log('addCalendarEvents -> ')
	setTimeout(function(){
		console.log('addCalendarEvents -> after setTimeout ')
		$(`.next`).on('click', function(){
			setTimeout(function(){
				addCalendarEvents();
			},300)
				
		});
		$(`.prev`).on('click', function(){
			setTimeout(function(){
				addCalendarEvents();
			},300)
				
		});
		$(`.day`).on('click', function(){
			setTimeout(function(){
				clickDayEvent();
			},300);	
		});

	},300)

}
/** 
* @function loadComportamentos() - responsável por carregar/adicionar comportamentos ao formulário 
* @param {String} -> modo - modo de carregamento atual do form
* @param {Int} - atividade - Atividade atual do processo
* @author {Jean Varlet}
*/
function loadComportamentos(modo, atividade){//TODO: Avaliar reescrita da function --
	if(modo == "ADD" || modo == "MOD"){
		if(atividade == 0 || atividade == 4){
			retGerDir($("#matriculaSolicitante").val());
		}
		if(atividade == 0 || atividade == 4 || atividade == 12  ){
		/*	 Jean Varlet 25/05/2021
			$("span", $("#dataEntrega")).click(function(){
				let hoje, data;		
				$(".day").click(function(){					
					setTimeout(function(){	
						hoje = moment();
						data = moment($("input", $("#dataEntrega")).val(), "DD/MM/YYYY");
						if(data.isAfter(hoje)){
							if(moment().weekdayCalc(hoje.format("/MM/DD/YYYY"),data.format("/MM/DD/YYYY"),[1,2,3,4,5]) >= 7){
								$("#solNoPrazo15").val('sim');
								showAlertPrazo('', 'hide');
								$("#dataEntrega").removeClass('has-error');
								$("#dvjustifica15dias").fadeOut();
								showAddItens('sim');
							}else{
								toast('Atenção!', "A data de entrega informada é menor que 7 dias úteis.", "warning");
								$("#solNoPrazo15").val('nao');
								showAlertPrazo('less15days', 'show');
								$("#dataEntrega").removeClass('has-error');
								$("#dvjustifica15dias").fadeIn();
								showAddItens('nao');
							}
						}else if(data.isSame(hoje, 'day')){
							toast('Atenção!', "Não é permitido solicitar para compras para o mesmo dia.", "warning");    
							showAlertPrazo('sameDay', 'show');
							$("#solNoPrazo15").val('nao');
							$("#dataEntrega").addClass('has-error');
							showAddItens('nao');
						}else{
							toast('Erro!', 'A data de entrega não pode ser anterior ao dia atual', 'warning');
							$("input", $("#dataEntrega")).val('');
							$("#dataEntrega").addClass('has-error');
							$("#dvjustifica15dias").fadeOut();
							showAlertPrazo('invalid', 'show');
							$("#solNoPrazo15").val('invalida');
					   }	
					   $("#spacerTemp").hide();	 
					},500);
				});
			});
		*/	
			$("span", $("#dataEntrega")).click(function(){
				addCalendarEvents(); //Adiciona eventos personalizados ao calendar exibido na tela
			});
			checkCargoSol(matricula);
			$("#additens").click(function(){ $("#orcamentoDisp").fadeIn(); $("#dvAnexarProp").fadeIn();});
			loadSwitchs('switchs');
			loadSwitchs('evSwitchs');
			$("#additens").click(function(){loadReais2();});
			$("#anexarArquivos").click(function(){createModalOfAttachments(atividade);});
			$("#cadastrarEvento").click(function(){openEventoModal();});	
		}// Fim  - Etapas -> início e ajuste de solicitação
		if(atividade == 5 ){//Assistente UABS--	
			$(".item:visible").each(function(){
				let _id = $(this);
				if($(".nomeCadastrar", $(this)).val() != ''){$(this).css('background-color', 'yellow');}	
				else{ $(this).css('background-color', 'white');}  		
			});
			setTimeout(function(){$(".delete").remove();},2000);
			$("#finalizarCotacao").click(function(){
				if(validaCotacao()){
					fnFinalizarCotacao();
				}
				else{
					toast('Atenção!', 'Há um item com pendência de preenchimento!', 'warning');
				}	
			});
			$("#addObs").click(function(){	addObs();});
			setTimeout(function(){$(".fluigicon-trash", $("#itensSolicitacao")).hide();},500);
			$("#addCotacao").click(function(){
				if($(`.entradaCotacao`).length >= 1){
					if(validaCotacao()){
						if(blockCotacao()){
							addItemCotacao();
							$("#dvFinCotacoes").fadeIn();
							return true
						}	
					}
				}else if(!$(`.entradaCotacao`).length ){
					addItemCotacao();
					$("#dvFinCotacoes").fadeIn();
					return true
				}
					
			});
			
			/*$("#gerarMovimentos").click(function(){
				parseItensFinal();
				setTimeout(function(){
					callGerarMovs();
				},500);	
			});*/
		}
		if(atividade == 12){
			$(`.editItem`).hide();
			$('#decisaoAjusteSol').val('ajustado');
			$('.btnAddProjAc:visible').prop("disabled", false);
			setTimeout(function(){
				$(".delRateiotbl").click(function(){
					let _id = $(this).attr("id").split('delRateiotbl___')[1];
					let indexer =  $(this).parent().parent().parent().attr("id").split('___')[1];
					$(this).parent().parent().remove();
					recalcTotalRateios(indexer);
						setTimeout(function(){
						  $("#addProjAcao___"+indexer).prop("disabled",false);	
					},500)	
				});
			},2000)
		
		
		}
		if(atividade == 18){
			loadSwitchs('swAprovGerente');
			$("#decisaoGerenteAprov").val('nao');
		}// Fim  - Etapas -> Assistente UABS
		if(atividade == 25){//Analista UABS
			loadSwitchs('swAnalUABS');	
			
			FLUIGC.switcher.setTrue($('#aprovAnalUABS'));
			hideDiv('dvSwitchCancUABS','dvCancelAnUABS','dvAjustAnUABS');
			$("#decisaoAnalUABS").val('sim');
			FLUIGC.switcher.setFalse("#cancelAnalUABS");
			
			
			$("#addCotacao").prop("disabled", true);
			setTimeout(function(){$(".fluigicon-trash", $("#itensSolicitacao")).hide();},500)
			setTimeout(function(){$(".delete").remove();	},2000);
			hideDiv('dvGerarMovimentos', 'observacoes');
			$(`#addObs`).hide();
		}
		if(atividade == 29 ){//Assistente UABS--	
			$(".item:visible").each(function(){
				let _id = $(this);
				if($(".nomeCadastrar", $(this)).val() != ''){$(this).css('background-color', 'yellow');}	
				else{ $(this).css('background-color', 'white');}  		
			});
			setTimeout(function(){$(".delete").remove();},2000);
			avisoAjusteUGP(atividade);
			$("#finalizarCotacao").click(function(){
				if(validaCotacao()){
					fnFinalizarCotacao();
				}
				else{
					toast('Atenção!', 'Há um item com pendência de preenchimento!', 'warning');
				}	
			});
			$("#addObs").click(function(){
				addObs();
			});	
			
			$(`#divBtnEnviar`).fadeIn();
			
			setTimeout(function(){$(".fluigicon-trash", $("#itensSolicitacao")).hide();},500);
			$("#addCotacao").click(function(){
				if($(`.entradaCotacao`).length){
					if(validaCotacao()){
						if(blockCotacao()){
							addItemCotacao();
							$("#dvFinCotacoes").fadeIn();
							return true
						}	
					}
				}else if(!$(`.entradaCotacao`).length ){
					addItemCotacao();
					$("#dvFinCotacoes").fadeIn();
					return true
				}
					
			});
		
		}
		if(atividade == 32){//Análise DAF
			loadSwitchs('swDAF');
			
			FLUIGC.switcher.setTrue($('#aprovaDaf'));
			hideDiv('dvDAFSWAjuste','dvDAFAjuste','dvDAFCancela')
			$("#decisaoDecDAF").val('aprovado');
			
			$("#continuidade").val('nao');
			$("#addCotacao").prop("disabled", true);
			$("#addObs").hide();
			setTimeout(function(){$(".delete").remove(); $("h3:first",$("#analiseDaf")).hide();},2000);	
			setTimeout(function(){$(".fluigicon-trash", $("#itensSolicitacao")).hide();},500);
		}
		if(atividade == 38){// Enviar AF
			//$("#gerarMovimentos").click(function(){callGerarMovs();$("#enviarAf").fadeIn();});
			setTimeout(function(){$(".delete").remove();},2000);
			$("#enviarAf").click(function(){
				toast('Enviado', 'E-mail enviado para o fornecedor', 'success');
			});
			
			$("#gerarAf").click(function(){
				gerarAF();
				showDiv('dvAnexoAF');
				$("#anexarArquivosAF").click(function(){createModalOfAttachments(atividade);});
				//toast('Enviado', 'E-mail enviado para o fornecedor', 'success');
			});
			
			//$("#gerarMovimentos").click(function(){callGerarMovs(); $("#enviarAf").fadeIn();});
			$("#enviarbtn").click(function(){parent.document.getElementById("workflowActions").querySelector("button").click();});	
		}
		if(atividade == 40){
			setTimeout(function(){$(".delete").remove();},2000)	
		}		
		if(atividade == 65){
			$(`#addCotacao`).fadeOut();
			$(`#divBtnEnviar`).fadeOut();
			
		
			
			setTimeout(function(){$(".delete").remove();},2000)	
			$("#enviarbtn").click(function(){parent.document.getElementById("workflowActions").querySelector("button").click();});
		}
		if(atividade > 5 && atividade != 18 && atividade != 12 && atividade != 63){
			checkSwitchForn();
			
			if(atividade != 65){
				$(`#documentos`).hide();
				$(`#dvGerarMovimentos`).hide();
			}
		}
		comportamentoMovimentos(atividade);
		blockFields(atividade);
	}
	FLUIGC.calendar('#dataEntrega' , {pickDate: true, pickTime: false, useCurrent: false});		
}
/**
 * @function comportamentoMovimentos() - responsável por controlar o comportamento de seleção de tipo de movimento na etapa 65 e posteriores -
 * @param {Int} etapa 
 */
const comportamentoMovimentos = (etapa) =>{
	let arrEtapas = [65, 38, 40];
	if(arrEtapas.includes(etapa)){
		FLUIGC.switcher.init("#swTipoMovimento");
		FLUIGC.switcher.setFalse("#swTipoMovimento");
		hideDiv('dvMovimentoFinal');
		if(etapa == arrEtapas[0]){
	
			FLUIGC.switcher.onChange("#swTipoMovimento", function(event, state) {
				if (state === true) {
					hideDiv('movFinanceiro');
					showDiv('movCompras');
				} else if (state !== true) {
					showDiv('movFinanceiro');
					hideDiv('movCompras');	
				}
			});
			clickEventMovimentos();
	
		}
		if(arrEtapas[0] != etapa  ){
			let tipomov = $(`#tipoMovimentoSel`);
			if( tipomov.val() === 'movFinanceiro'){
				FLUIGC.setFalse("#swTipoMovimento");
				$(`#dvDetalhesMov`).fadeIn();
			}
			if( tipomov.val() === 'movCompras'){
				FLUIGC.setTrue("#swTipoMovimento");
				$(`#dvDetalhesOrdemCompra`).fadeIn();
			}
			
		}
	}
	
}
const clickEventMovimentos = () =>{
	$("#gerarMovimentos").click(function(){
		parseItensFinal();
		setTimeout(function(){
			callGerarMovs();
		},500);	
	});
	$("#gerarOrdemCompra").click(function(){
		parseItensFinal();
		setTimeout(function(){
			callGerarMovsOC();
		},500);	
	});
}
blockFields = (atividade) =>{
	if(atividade != 0 && atividade != 4 && atividade != 12){
		setTimeout(function(){
			$(`.select2-hidden-accessible`, $('#itens')).each(function(){
				var _name = $(this).attr("name");
				console.log(`${_name}`);
				desabilitaZoom(_name);	 
			});
			disableDivItens('itens')
		},500)
		
	}
}
function avisoAjusteUGP(atividade){ //($("#justJustifUABS").val()
    if(atividade == 29){
		if($(`#infoAjuste`).length){
			$(`#infoAjuste`).remove();	
		}
		if($(`#alertaAjuste`).length){
			$(`#alertaAjuste`).remove();	
		}
        $(`#dvAlertAjust`).append(`
         <div class="alert alert-info" role="alert" id="infoAjuste" style="margin-top:15px" ><h5>Na etapa de edição é possível substituir as cotações ou selecionar a proposta de um fornecedor diferente. OBS.: Ao adicionar uma nova cotação, as cotações anteriores serão excluídas. A exclusão acontecerá ao finalizar a inserção. </h5></div>
        <div class="alert alert-warning" role="alert" id="alertaAjuste" style="margin-top:15px" ><h5>Justificativa de ajuste: ${$("#justJustifUABS").val()} </h5></div>
        `)
    }
}
/**
 * @function checkSwitchForn() - responsável por replicar o status de seleção do switch dos mapas de compras nas atividades posteriores a 5
 */
function checkSwitchForn(){
    let p = JSON.parse($("#cotacaoVencedora").val()); //cotacaoVencedora
	if(p.tipo === 'fornecedor'){
        let f = retCnpjFornMov(p.codcfo);
        $("h4[id^='cnpjForn___']").each(function(){
            if($(this).text() == f){
               var _pos = $(this).attr("id").split('___')[1];
               FLUIGC.switcher.enable("#selFornMapa___"+_pos); 
               FLUIGC.switcher.setTrue("#selFornMapa___"+_pos);
               
               if(atividade != 29){
            	   FLUIGC.switcher.disable("#selFornMapa___"+_pos);
               }
            }  
        });
    }

    if(p.tipo === 'item'){
        p.itens.forEach((value, i) =>{
            $(".selItemMapa").each(function(){
                var pS = $(this).attr("id").split('___')[1];
                if($(`#codProd___${pS}`).val() == value.codproduto && $(`#fornCnpj___${pS}`).val() == value.cnpj){
                    FLUIGC.switcher.enable("#selItemMapa___"+pS); 
                    FLUIGC.switcher.setTrue("#selItemMapa___"+pS);
                    
                    if(atividade != 29){
                 	   FLUIGC.switcher.disable("#selFornMapa___"+_pos);
                    }
                }
            });    
        })
    } 
}

function retCnpjFornMov(codcfo){
    let forn = DatasetFactory.createConstraint('CODCFO', codcfo, codcfo, ConstraintType.MUST);
    let _ret = DatasetFactory.getDataset('dsClienteRm2', null, [forn], null);
    if(!jQuery.isEmptyObject(_ret)){
        return _ret.values[0].CGCCFO;    
    }
}

/** Carrega comportamento de conversão para valor financeiro para os campos que possuem
*  a class reais através da classe reais();
* @param {string}
* @returns {string}
* @author {Jean Varlet}
*/
function loadReais2(){
	let _pos = $(".reais:visible:last").attr("id").split("___")[1];
	$(`#valCustoAproxItem___${_pos}`).click(function(){
		$(this).val('');	
	});
	$(`#valCustoAproxItem___${_pos}`).blur(function(){
		if($(`#valCustoAproxItem___${_pos}`).val().indexOf('R$') == -1){
			let val = reais($(`#valCustoAproxItem___${_pos}`).val());
			$(`#valCustoAproxItem___${_pos}`).val(val);
			$(`#valorTotItemRat___${_pos}`).val(totalProd(_pos));	
		}		
	});
	$(`#valCustoAproxItem___${_pos}`).keypress(function(e){
		if(e.which == 13){	
			$(this).blur();
		}	
	})
	$(`#quantidade___${_pos}`).click(function(){
		$(`#valorTotItemRat___${_pos}`).val(totalProd(_pos));	
	})
	$(`#quantidade___${_pos}`).blur(function(){
		$(`#valorTotItemRat___${_pos}`).val(totalProd(_pos));	
	})

}
/**
 * @function totalProd() - retorna o valor total do produto onde o valor foi informado
 * @param {Int} - posicao
 */
totalProd = (posicao) => {
	let qtd = $(`#quantidade___${posicao}`).val();
	let total = $(`#valCustoAproxItem___${posicao}`).val();
	let vlr = reais(floatReais(total) * parseFloat(qtd));
	return vlr;
}
/** @function  showAlertPrazo() - Auxiliar - recebe o tipo de situação para a data selecionada
 * para entrega das compras.
 * @author {Jean Varlet}
 * @param {string} - tipo -> sameDay/less15Days
 * @param {string} - modo -> show/hide
 */
function showAlertPrazo(tipo, modo){
	if(modo  == 'show'){
		if($("#dvAlertaPrazo").children().length){
			$("#dvAlertaPrazo").children().remove();	
		}
		if(tipo == 'sameDay'){
			$("#justifica15dias").val('');
			$("#dvjustifica15dias").fadeOut();
			$("#dvAlertaPrazo").fadeIn();
			$("#dvAlertaPrazo").append('<div class="alert alert-warning" role="alert">Não é permitido selecionar a data de entrega para o mesmo dia da solicitação</div>')
		}else if(tipo == 'less15days'){
			$("#dvAlertaPrazo").fadeIn();
			$("#dvAlertaPrazo").append('<div class="alert alert-warning" role="alert">A solicitação não está dentro do prazo mínimo de 7 dias úteis.Preencha a justificativa abaixo para prosseguir.</div>')	
		}else{
			$("#justifica15dias").val('');
			$("#dvjustifica15dias").fadeOut();
			$("#dvAlertaPrazo").fadeIn();
			$("#dvAlertaPrazo").append('<div class="alert alert-warning" role="alert">Não é permitido realizar uma solicitação com data anterior a hoje.</div>')		
		}
	}
	if(modo == 'hide'){
		$("#dvAlertaPrazo").children().remove();
		$("#dvAlertaPrazo").fadeOut();		
	}	
}
/** 
 * @function showAddItens() - Controla a exibição da área de justificativa e variáveis auxiliares pra solicitações dentro do prazo de 7 dias úteis e fora do prazo
 * @author{Jean Varlet}
 * @param {String} prazo - sim/nao
 */
function showAddItens(prazo){
    if(prazo == 'sim'){// Dentro do prazo de 7 dias úteis prévios
        $("#itensSolicitacao").fadeIn();
		$("#dvEvento").fadeIn(); 
    }else{
        $("#itensSolicitacao").fadeOut();
        $("#dvEvento").fadeOut();
           $("#justifica15dias").click(function(){
            if($(this).val() != ''){
				$("#itensSolicitacao").fadeIn(); 	   
            }else{
                $(this).keypress(function(){
                    if($(this).val().length > 5){
						$("#itensSolicitacao").fadeIn();
						$("#dvEvento").fadeIn();	   
                    }
                });    
            }
        })        
    }
}
/**
 * @function showNaturezas() - responsável por controlar a exibição dos itens de natureza por etapa do processo
 * @param {Int} etapa 
 */
function showNaturezas(etapa){
	if(etapa > 4){
		$(".dvSelNatureza").fadeIn();
	}
	$(".naturezaProd").each(function(){
		if($(this).val() == ''){
			let _id = $(this).attr("id");
			$("#"+_id).hide();
		}
	})
	$(".naturezaProdSel").each(function(){
		if($(this).val() == ''){
			let _id = $(this).attr("id");
			$("#"+_id).hide();
		}
	})

}
/**
 * @function addObs() - Adiciona novo registro de observação - 
 * @author{Jean Varlet}
 */
addObs = () =>{
    let pos = newPosObs();
    $(`#registros`).append(
		`<div class="obs" id="obs_${pos}">
			<div class="row" style="background-color:#60C1E0; color:white;">
				<div class="col-md-10 ">
					<h4><strong>Observação n.º ${pos}</strong></h4>
				</div>
				<div class="col-md-1 text-right">
					<i class="fluigicon fluigicon-trash icon-md btn btn-danger" id="remObs_${pos}" style="cursor:pointer; margin-top:2px;"></i>
				</div> 
				<div class="col-md-1 text-right">
					<i class="fluigicon fluigicon-pencil icon-md btn btn-warning" id="editObs_${pos}" style="cursor:pointer; margin-top:2px;"></i>
				</div> 
			
			</div>
			<div class="row" style="margin-top:15px;">
				<div class="col-md-12 col-sm-12 form-group">
					<select id="selObs_${pos}" class="selObs form-control">
						<option value="0" selected>Selecione...</option>
						<option value="1" selected>Dispensa para a terceira proposta</option>
						<option value="2" selected>Desclassificação a primeira colocada</option>
						<option value="3" selected>Texto livre</option>
					</select>
				</div>
			</div><!--row-->
			<div class="row">
				<div class="col-md-12 col-sm-12 form-group">
					<textarea id="textObs_${pos}" class="textObs form-control"></textarea>
				</div>
			</div><!--row-->
		</div><!--.obs-->`
	);
	$(`#remObs_${pos}`).click(function(){$(`#obs_${pos}`).remove();});	
	$(`#editObs_${pos}`).click(function(){toast('Ok!', 'Item liberado para edição', 'warning');});	
	$(`#selObs_${pos}`).click(function(){
		if($(this).val() == 0 || $(this).val() == 3){
			$(`#textObs_${pos}`).val('');
		}
		if($(this).val() == 1 ){
			$(`#textObs_${pos}`).val(`Pedimos dispensa para a terceira proposta, pois até o momento não recebemos retorno positivo das outras empresas contatadas.`);
		}
		if( $(this).val() == 2 ){
			$(`#textObs_${pos}`).val(`Desclassificamos a primeira colocada, pois a mesma apresentou pendências junto à Caixa Econômica Federal / Receita Federal do Brasil, conforme documento anexo ao processo, não sendo possível gerar a respectiva certidão via internet.`);
		}
	});	
}
/**
 * @function newPosObs() - Retorna novo indexador de posição para um registro de obs
 * @author {Jean Varlet}
 */
newPosObs = () =>{
    let lastPos = $(`.obs`, $(`#registros`)).length;
    if(lastPos > 0){
        return parseInt(lastPos) + 1;
    }else{
        return 1;
    }
}
/**
 * @function fillObs() - Retorna as observações preenchidas na etapa 2 do processo para as demais etapas seguintes
 * @param {Int} - atividade
 */
fillObs = (atividade) =>{
	if($(`#obsJSON`).val() != '' && atividade > 5){
		let conteudo =  JSON.parse($(`#obsJSON`).val());
		for(var i = 0; i < conteudo.length; i++){
			var pos = i + 1;
			$(`#registros`).append(
				`<div class="obs" id="obs_${pos}">
					<div class="row" style="background-color:#60C1E0; color:white;">
						<div class="col-md-10 ">
							<h4><strong>Observação n.º ${pos}</strong></h4>
						</div>
						<div class="col-md-1 text-right">
							<i class="fluigicon fluigicon-trash icon-md btn " id="remObs_${pos}" style="cursor:pointer; margin-top:2px;"></i>
						</div> 
						<div class="col-md-1 text-right">
							<i class="fluigicon fluigicon-pencil icon-md btn " id="editObs_${pos}" style="cursor:pointer; margin-top:2px;"></i>
						</div> 
					
					</div>
					<div class="row" style="margin-top:15px;">
						<div class="col-md-12 col-sm-12 form-group">
							<select id="selObs_${pos}" class="selObs form-control">
								<option value="0" selected>Selecione...</option>
								<option value="1" selected>Motivo 1</option>
								<option value="2" selected>Motivo 2</option>
								<option value="3" selected>Outros</option>
							</select>
						</div>
					</div><!--row-->
					<div class="row">
						<div class="col-md-12 col-sm-12 form-group">
							<textarea id="textObs_${pos}" class="textObs form-control"></textarea>
						</div>
					</div><!--row-->
				</div><!--.obs-->`
			);
			$(`#selObs_${pos}`).val(conteudo[i].select);
			$(`#textObs_${pos}`).val(conteudo[i].text);
			$(`#selObs_${pos}`).prop("disabled", true);
			$(`#textObs_${pos}`).prop("disabled", true);
		}	
	}
}
/**
 * @function disableEtradasCot() - desabilita o botão responsável por add cotações na etapa 2 do processo
 */
function disableEntradasCot(){
    $("input", $("#dvCotacoesFilhos")).each(function(){
        let _id = $(this).attr("id");
        $("#"+_id).prop("readonly", true);
    });
    $("textarea", $("#dvCotacoesFilhos")).each(function(){
        let _id = $(this).attr("id");
        $("#"+_id).prop("readonly", true);
    });
    $(".cotSwitchs").each(function(){
        let _id = $(this).attr("id");
        FLUIGC.switcher.disable("#"+_id);
    });
    $(".delCotacao").remove();
}
/**
 * @function formatFieldReais() - responsável por inicializar campos de valor financeiro
 * @param {String} - id - id do campo a ser inicializado
 */
formatFieldReais = (id) => {
	if(id !== undefined){
		$(`#${id}`).click(function(){$(this).val('');});
			$(`#${id}`).blur(function(){
				let _val = reais($(this).val());
				$(this).val(_val);
			});
	}
}
/**
 * @function navMapasCompras() - Adiciona navegação nos mapas de compras nas etapas de visualização
 * @param {Int} = atividade
 */
navMapasCompras = (atividade) =>{
	if(atividade !== undefined){
		$("#navPorForn").click(function(){
			$("#dvShowMapaItem").hide();	
			$("#dvShowMapaForn").fadeIn();
			//TODO: validar se os dados já estão carregados para chamar ou não função parseCotacoesMapa();
			if(!$("#dvShowMapaForn").children().length){
				parseCotacoesMapa(atividade);
			}
			$("#navPorItem").parent().removeClass('active');	
			$("#navPorForn").parent().addClass('active');
		})
		$("#navPorItem").click(function(){
			$("#dvShowMapaForn").hide();	
			$("#dvShowMapaItem").fadeIn();
			//TODO: validar se os dados já estão carregados para chamar ou não função parseCotByPrice();
			if(!$("#cotacoesPorItem").length){
				parseCotByPrice();
			}
			$("#navPorForn").parent().removeClass('active');	
			$("#navPorItem").parent().addClass('active');	
		})
		if(atividade > 5 && atividade != 18){
			checkSwitchForn();	
		}
	}
}
/**
 * @function showAnexos() - responsável pela exibição dos anexos nas etapas posteriores do processo -
 * @param {*} etapa 
 */
 function showAnexos(etapa){
	if(etapa > 4){
		if($("#anexado").val() != 'nao'){
			$("#dvShowAnexos").fadeIn();
			setTimeout(function(){
				fnLinkArquivos($("#pastaAnexos").val());
			},1000)	
		}
	}
}
/**
 * @function appendRateios() - Aux. de parseItensRateios() - Exibe os dados retornados do JSON do form
 * @param {*} indexer 
 * @param {*} unidade 
 * @param {*} projeto 
 * @param {*} acao 
 * @param {*} percentual 
 * @param {*} valor 
 */
function appendRateios(indexer, unidade,projeto, acao, percentual, valor, codUnidade, modo){
    console.log('appendRateios()->modo->'+modo )
	if(modo == 'edit'){
		$("#bodyRateiostbl___"+indexer).append('<tr>'+
		'    <td ><i class="fluigicon fluigicon-trash icon-sm btn btn-danger delRateiotbl" style="cursor:pointer;" id="delRateiotbl___'+indexer+'" ></i> </td>'+
		'    <td class="unidadeTbl dataTableRateios">'+unidade+'</td>'+    
		'    <td class="projetoTbl dataTableRateios">'+projeto+'</td>'+
		'    <td class="acaoTbl dataTableRateios">'+acao+'</td>'+ 
		'    <td class="percentualTbl dataTableRateios">'+percentual+'</td>'+ 
		'    <td class="valItemTblRat dataTableRateios">'+valor+'</td>'+  
		'    <td class="codUnidadeTbl dataTableRateios" style="display:none;">'+codUnidade+'</td>'+  
		'	</tr>'    );
	}else{
		$("#bodyRateiostbl___"+indexer).append('<tr>'+
		'    <td></td>'+
		'	 <td class="unidadeTbl dataTableRateios">'+unidade+'</td>'+    
		'    <td class="projetoTbl dataTableRateios">'+projeto+'</td>'+
		'    <td class="acaoTbl dataTableRateios">'+acao+'</td>'+ 
		'    <td class="percentualTbl dataTableRateios">'+percentual+'</td>'+ 
		'    <td class="valItemTblRat dataTableRateios">'+valor+'</td>'+  
		'    <td class="codUnidadeTbl dataTableRateios" style="display:none;">'+codUnidade+'</td>'+  
		'	</tr>'    );
	}
        
}
/**
 * @functiom retValMenorCot() - Retorna o valor da menor proposta para a etapa de aprovação do gerente
 */
function retValMenorCot(){
    if($("#conteudoFinal").val() != ''){
        var data = JSON.parse($("#conteudoFinal").val());
        if(data.cotacao.length){
            var _total = 0;
            for(var i = 0; i < data.cotacao.length; i++){
                _total += floatReais(data.cotacao[i].valor) * data.cotacao[i].quantidade;    
            }
            return reais(_total);
        }
    }    
}
/** 
 * @function textAprovGerente() - Exibe texto com o valor da cotação mais barata para a etapa 18 do processo
 * @author {Jean Varlet}
 */
 function textAprovGerente(){
	$("#txtAprovGer").text(
		`Prezado Gerente, a cotação realizada na solicitação de compras: ${$("#nrSolicitacao").val()} retornou um valor maior que o orçamento máximo definido. 
		Solicitamos a sua aprovação para dar continuidade a solicitação de compras. `
	)
	$("#txtOrcinf").text(`Orçamento Informado: ${$("#valorOrcamentoGer").val()}`);
	$("#txtMenorCot").text(`Cotação com o menor valor: ${retValMenorCot()}`);
}

/**
 * @function delCotacao() - responsável por excluir cotações na etapa 5 do processo
 * @param {Int} - id
 * @param {Int} - pos
 */
 delCotacao = (_id, _pos) =>{
	if($(`#cFolderId___${_pos}`).val() != '' ||  $(`#pFolderId___${_pos}`).val() != ''){
		delFornFolder($(`#codcfo___${_pos}`).val())
	}
	setTimeout(function(){
		$("#entradaCot___"+_pos).remove();
		$("#itensCompCot___"+_pos).remove();
		$("#certCotacao___"+_pos).remove();
		$("#dvCotacao___"+_pos).remove();
		$("#totalCot___"+_pos).remove();
		$("#dvObsCot___"+_pos).remove();
		$("#showAnexos___"+_pos).remove();
		$("#cFolderId___"+_pos).remove();
		$("#pFolderId___"+_pos).remove();
		$("#tipoForn___"+_pos).remove();
		$("#aviso___"+_pos).parent().parent().remove();
	},500)
	setTimeout(function(){reordenarPropostas();},700);
 }
/**
 * @function delFornFolder() - remove a pasta de anexos do fornecedor-
 * @param {*} codcfo 
 */
 function delFornFolder(codcfo){
    if(codcfo !== undefined){
        var retorno = ajaxApi('listarDocumentos', $("#pastaAnexos").val());
        if(retorno.content.length){
            retorno.content.forEach((fornecedor, i)=>{
                if(fornecedor.description == codcfo){
                   removerArquivoPasta(fornecedor.id);     
                }
            })
        }
    }
    
}
/**
 * @function blockCotacao() - responsável por bloquear os campos da cotação atual antes de inserir uma nova
 */
 blockCotacao = () =>{
	if( $(`.fornecedor`).length){
		let _pos = $(`.fornecedor:last`).attr("id").split('___')[1]
		disableDivItens(`entradaCot___${_pos}`, `itensCompCot___${_pos}`,`certCotacao___${_pos}`,`dvCotacao___${_pos}`,
		`totalCot___${_pos}`,`dvObsCot___${_pos}`,`showAnexos___${_pos}`);
	}
	return true;	
 }

 /**
 * @function reordenarPropostas() - reordena o identificador visual das propostas -
 */
  function reordenarPropostas(){
    if($('.entradaCotacao').length){
        var ordem = 0;
        $('h3', $('.entradaCotacao')).each(function(){
            ordem += 1;
            $(this).text(`Proposta: ${ordem}`);
        })
    }    
}
/**
 * @function fnAppendCotacoes() - responsável por add filhos para inserção de cotações na segunda etapa do processo
 * @param {*} ordem 
 * @param {*} cnpj 
 * @param {*} fantasia 
 * @param {*} produtos 
 * @param {*} valorTotal 
 * @param {*} dataEntrega 
 */
 function fnAppendCotacoes(ordem, cnpj, fantasia, produtos,  valorTotal, dataEntrega){
    $("#dvCotacoesFilhos").append(
		'<div id="cotacao___'+ordem+'">'+
		'	<div class="row">'+
		'		<div class="col-md-1"></div>'+
		'		<div class="col-md-10">'+
		'		<h3>Cotação: '+ordem+'</h3>'+
		'		</div>'+
		'		<div class="col-md-1"></div>'+
		'	</div><!--row-->'+
        '    <div class="row">'+
        '        <div class="col-md-1"></div>'+
        '        <div class="col-md-5 col-sm-12">'+
        '           <h3>Fornecedor</h3> '+
        '           <h4 style="color:#2E66B7;">'+fantasia+'</h4>'+
        '        </div>'+
        '        <div class="col-md-5 col-sm-12">'+
        '           <h3>CNPJ</h3> '+
        '           <h4 class="cnpjForn" id="cnpjForn___'+ordem+'" style="color:#2E66B7;">'+cnpj+'</h4>'+
        '        </div>'+
        '        <div class="col-md-1"></div>'+
        '    </div><!--row-->'+
        '    <div class="row">'+
        '        <div class="col-md-1"></div>'+
        '        <div class="col-md-5 col-sm-12">'+
        '           <h3>Data de Entrega</h3> '+
        '           <h4 style="color:#2E66B7;">'+dataEntrega+'</h4>'+
        '        </div>'+
        '        <div class="col-md-5 col-sm-12">'+
        '           <h3>Valor Total</h3> '+
        '           <h4 style="color:#2E66B7;">'+valorTotal+'</h4>'+
        '        </div>'+
        '        <div class="col-md-1"></div>'+
		'    </div><!--row-->'+
		//Proposta Anexada ----
		'	<div class="row">'+
		'		<div class="col-md-1"></div>'+
		'		<div class="col-md-10 col-sm-12">'+
		'			<h3>Proposta Anexada</h3>'+
		'			<a id ="linkProposta___'+ordem+'" href="#"><i class="fluigicon fluigicon-file-pdf icon-md"></i>  baixar</a>'+
		'		</div>'+
		'		<div class="col-md-1"></div>'+
		'	</div><!--row-->'+
		//Proposta Anexada ----
		//Exibe certidões ---
		'	<div class="row">'+
		'		<div class="col-md-1"></div>'+
		'		<div class="col-md-10 col-sm-12">'+
		'			<h3>Certidões</h3>'+
		'		</div>'+
		'		<div class="col-md-1"></div>'+
		'	</div><!--row-->'+
        // Título dos produtos cotados -->
        '    <div class="row">'+
        '        <div class="col-md-1"></div>'+
        '        <div class="col-md-10 col-sm-12" >'+
        '            <h3><i class="fluigicon fluigicon-enrollment-verified icon-md"></i> Itens Cotados</h3>'+
        '        </div>'+
        '        <div class="col-md-1"></div>'+
        '    </div><!--row-->'+
        //Produtos cotados -->LOOP
        '    <div id="loopItens___'+ordem+'"></div><!--loopItens___-->'+
        
        '</div><!--ordem-->'

    )  

    //Loop itens da cotação->

    if(produtos.length){
        console.log('produtos -> '+ produtos.length);
        for(var i = 0; i < produtos.length; i++){
			var _disponivel = produtos[i].disponivel;
			
            var _quantidade = produtos[i].quantidade;
			var _valor = produtos[i].preco; 
			
            var _nomeProd = produtos[i].titulo; 
            var _qtdDesejada = produtos[i].qtdDesejada; 
            $("#loopItens___"+ordem).append(

                '    <div class="row" id="proposta___'+ordem+'">'+
                '        <div class="col-md-1"></div>'+
                '        <div class="col-md-4 col-sm-12">'+
                '           <h3>Item</h3> '+
                '           <h4 style="color:#2E66B7;">'+_nomeProd+'</h4>'+
                '        </div>'+
                '        <div class="col-md-2 col-sm-12">'+
                '           <h3>Quantidade</h3> '+
                '           <h4 style="color:#2E66B7;">'+_quantidade+' de '+_qtdDesejada+ '</h4>'+
                '        </div>'+
                '        <div class="col-md-2 col-sm-12">'+
                '           <h3>Valor</h3> '+
                '           <h4 style="color:#2E66B7;">'+_valor+'</h4>'+
                '        </div>  '+
                '        <div class="col-md-2 col-sm-12">'+
                '           <h3>Total</h3> '+
                '           <h4 style="color:#2E66B7;">'+reais(parseInt(_quantidade) * floatReais(_valor))+'</h4>'+
                '        </div>  '+
                '        <div class="col-md-1"></div> '+
				'    </div><!--row-->'+
				'<div class ="row">'+
				'	<div class="col-md-1"></div>'+
				'	<div class="col-md-10"><hr></div>'+
				'	<div class="col-md-1"></div>'+
				'</div><!--row-->'
                
			)
			if(_disponivel == 'nao'){
				$("#proposta___"+ordem).css('background-color:red');		
			}
        }
    }  
}
/**
 * @function retDadosCliFor() - retorna o endereço de email do fornecedor vencedor
 * @param {*} CODCFO 
 * @returns 
 */
function retDadosCliFor(CODCFO){
    let ret = DatasetFactory.getDataset('dsClienteRM2', null, null, null);
    if(!jQuery.isEmptyObject(ret.values)){
        for(var i = 0; i < ret.values.length; i++){
            if(ret.values[i].CODCFO = CODCFO){
                if(ret.values[i].EMAIL != '' && ret.values[i].EMAIL != null){
                    return ret.values[i].EMAIL;
                }else{
                    //Chamar modal para solicitar email
                }
            }
        }
    }else{
        toast('Erro', 'Não foi possível retornar os dados do fornecedor.', 'danger');
    }
}
/**
 * @function sendMail() - Function para envio de emails via dataset
 */
 function sendMail(){	
    let _data = JSON.parse($(`#conteudoFinal`).val());
	let email, dataInicio, dataFim, titulo, resultado, template, aplicacaoConteudo, tenantId, template1, template2, cst1, consulta;
    if(!jQuery.isEmptyObject(_data)){
        //TODO: Adicionar tabela para exibir produtos e status 
       
		email = retDadosCliFor(_data["codcfo"]);
        	
    }
    var parametros = {
        param: [
            { "PRODUTOS": mountTableProds() },
            { "LINK": genUrlAcesso()}
           
        ]
    }
		var destinatarios = ['jeanvarlet@hotmail.com', fnGetColabData($('#matSolicitante').val(), 'mail')]
		var fields = [$('#matSolicitante').val(), 'cadastroProdutos', JSON.stringify(parametros), JSON.stringify(destinatarios)]
		var ds = DatasetFactory.getDataset('dsEnvioEmail', fields, null, null)
		ds;
	setTimeout(function(){
		FLUIGC.toast({
	        title: 'Notificação!',
	        message: '<br>E-mail enviado -' ,
	        type: 'success'
	
			});
		
	}, 1000)
		
	
}//notificarColaborador(39, 'solicitacao', $("#idSolicitacao").val());

function fnGetColabData(matricula, ret){
    if(matricula != ''){
        var _cons1 = DatasetFactory.createConstraint('colleaguePK.colleagueId', matricula, matricula, ConstraintType.MUST);
        var _retorno = DatasetFactory.getDataset('colleague', null, [_cons1], null);
        if(!jQuery.isEmptyObject(_retorno)){
            if(ret == 'email'){
                return _retorno.values[0]['mail'];
            } 
            else if(ret == 'login'){
                return _retorno.values[0]['login'];
            } 
        }else{
            console.log('Não foi possível retornar o email do Solicitante.');
        }
    }
}
/**
 * @function genUrlAcesso() - Monta a url de acesso a solicitação do processo enviado por email
 * @author {Jean Varlet}
 */
genUrlAcesso = () =>{
    let srvUrl = parent.WCMAPI.serverURL;
    let tenant = 1;
    if(srvUrl.indexOf('fluighomolog') == -1){
        tenant = 'sebraepe';
    }
    let finalUrl = `${srvUrl}/portal/p/${tenant}/pageworkflowview?app_ecm_workflowview_detailsProcessInstanceID=${$("#nrSolicitacao").val()}`;
    return finalUrl;
    //http://fluighomolog.pe.sebrae.com.br:8080/portal/p/1/pageworkflowview?app_ecm_workflowview_detailsProcessInstanceID=8907
}
/**
 * @function mountTableProds() - Monta table html listando os produtos solicitados e a situação de cadastro
 * @author {Jean Varlet}
 */
mountTableProds = () => {
    let qtd = $("input[id^='nomeFantasia___']").length;
    let listagem = '';
    for(var i = 0; i < qtd; i++){
        var pos = $("input[id^='nomeFantasia___']")[i].id.split('___')[1];
        var fantasia = $(`#nomeFantasia___${pos}`).val();
        var situacao = '<b  style="color:green;">Cadastrado </b>' ;
        if($(`#cadSucesso___${pos}`).val() != 'sim'){
            situacao = '<b  style="red:green;">Não cadastrado </b>';
        }
        listagem += `<tr>
                        <td>${fantasia}</td>
                        <td>${situacao}</td>
                    </tr>`
    }
    return `<table style="width:100%; font-size:18px;">
                <thead>
                    <tr style="background-color:#006FBC; color:white;">
                        <td  style="width:80%;"><b>Produto</b></td>
                        <td  style="width:20%;"><b>Situação</b></td>
                    </tr>
                </thead>
                <tbody>
                    ${listagem}
                </tbody>
            </table>`;
}
/**
 * @function listFonrFiles() - responsável por pegar o cod do forn no JSON e encontrar o id da pasta do respc. forn
 * @param {String} codcfo
 * @param {String} tipo - Proposta/Certidoes
 */
function listFornFiles(codcfo ,tipo){
	var arrRet = [];
	if(codcfo !== undefined){
		let centralFolder = ajaxApi('listarDocumentos', $("#pastaAnexos").val());
		centralFolder.content.forEach((folder, x)=> {
            if(folder.description == codcfo){
				var subFolder = ajaxApi('listarDocumentos', folder.id);
				subFolder.content.forEach((pasta, y)=>{
					if(pasta.description == tipo){
						arrRet.push(exibirAnexosForn(pasta.id, tipo));
					}	
				})
                
            }
        })	
	}
    return arrRet;
}
/**
 * @function exibirAnexosForn() - aux de listFornFiles - responsável por varrer e exibir os arquivos da pasta
 * @param {Int} folderId 
 */
function exibirAnexosForn(folderId, tipo){
	var arrSaida = [];
    if(folderId !== undefined){
        var files = ajaxApi('listarDocumentos', folderId);
        files.content.forEach((file, i)=>{
            console.log(`id-> ${file.id} `);
            console.log(file.fileURL)
			
			arrSaida.push(file.id, file.fileURL);
			
			
        });
		return arrSaida;
    }
} //listFornFiles()

/** 
 * @function fnDadosInteracao() - Preenche os dados ocultos de interação da etapa
 *  @author {Jean Varlet}
 *  @param {Int} - etapa do processo 
 */
 function fnDadosInteracao(etapa, isMobile){
    let matricula = parent.WCMAPI.getUserCode();
	let nome = parent.WCMAPI.getUser();
    if(etapa == 5 ){// Assistente UABS
        if($("#dataAssUABS").val() != ''){
            $("#dataAssUABS").val(moment().format("DD/MM/YYYY"));
        }else{
            $("#data2AssUABS").val(moment().format("DD/MM/YYYY"));
        }
        $("#matriculaAssUABS").val(matricula);
        $("#nomeAssUABS").val(nome);  
    }
    if(etapa == 12){// Ajuste de Solicitação - usuário solicitante
        $("#dataAjusteSol").val(moment().format("DD/MM/YYYY"));
        $("#matriculaAjusteSol").val(matricula);
        $("#nomeAjusteSol").val(nome); 
    }
    if(etapa == 18){// Gerente Aprova Valor
        $("#dataGerenteAprov").val(moment().format("DD/MM/YYYY"));
        $("#matriculaGerenteAprov").val(matricula);
        $("#nomeGerenteAprov").val(nome);      
    }
    if(etapa == 25){ // Analista UABS --
        $("#dataAnalUABS").val(moment().format("DD/MM/YYYY")); 
        $("#matriculaGerenteAprov").val(matricula);
        $("#nomeAnalUABS").val(nome);       
    }
    if(etapa == 29){// Ajuste UABS
        $("#dataAjusUABS").val(moment().format("DD/MM/YYYY"));
        $("#matriculaAjusUABS").val(matricula);
        $("#nomeAjusUABS").val(nome);     
    }
    if(etapa == 32){// Análise DAF
        $("#dataDecDAF").val(moment().format("DD/MM/YYYY"));
        $("#matriculaDecDAF").val(matricula);
        $("#nomeDecDAF").val(nome);     
    }
    if(etapa == 38){// Envio AF
        $("#dataEnviaAF").val(moment().format("DD/MM/YYYY"));
        $("#matriculaEnviaAF").val(matricula);
        $("#nomeEnviaAF").val(nome);    
	}
	hideEnviarBtn(isMobile);
	showEtapaForm(etapa, modo);
	
}
 
function gerarAF() {
    let idMovs = [];
    var IdMov = '';
    
    if($(`#tipoMovimento`).val() === 'fornecedor'){
	    //ids Movimentos gerados -> #movimentosGerados
	    if($(`#movimentosGerados`).val().split(',').length){//Checa se possui mais de 1 movimento gerado
	        $(`#movimentosGerados`).val().split(',').forEach((value, i)=>{
	            if(!isEmpty(value)){
	                 idMovs.push(value);
	            }
	           
	        })    
	    }else{
	        idMovs.push($(`#movimentosGerados`).val());
	    }
	    idMovs.forEach((value, i)=>{
	    	IdMov = value;
	    })
	}
    
	if($(`#tipoMovimento`).val() === 'item' || $(`#tipoMovimento`).val() === 'itens'){
	     //ids Movimentos gerados -> #movimentosGerados
	}

	// cria uma nova janela para exibição do conteúdo do relatório em PDF
	newWindow = window.open('RMReports', 'pagina');
	newWindow.document.write("<iframe id='iFrameReport' width='100%' height='100%' src='" + getBytesRMReport(IdMov) + "'></iframe>");

	function getBytesRMReport(IdMov) {

		// Constraint com o identificador do boleto que será utilizado para geração do realtório
		var _IdMov = DatasetFactory.createConstraint("IDMOV", IdMov, IdMov, ConstraintType.MUST);
		var constraints = new Array(_IdMov);

		var resultado = "";

		// dsRelatorioWs é identificador do DataSet exportado para o Fluig
		var dataset = DatasetFactory.getDataset("dsWsReport", null, constraints, null);
		var wsReport = dataset.values[0];

		// seta o formato de abertura da string base 64 retornada pelo Web Service do RM Reports para PDF
		if (dataset.values.length == 1) {
			resultado = "data:application/pdf;base64, " + wsReport["RELATORIO"];
		}

		return resultado;
	}
}

$(function () {
	$('#tipoMovimentoOC').change(function(){
		if($(this).val() == "ordemCompra"){
			hideDiv('dvMovimentoFinal');
			showDiv('dvMovimentoOrdemCompra');
		}
		else{
			hideDiv('dvMovimentoOrdemCompra');
			showDiv('dvMovimentoFinal');
		}
	});
})