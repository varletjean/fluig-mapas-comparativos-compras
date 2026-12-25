/**
 * @swComportamentoMapas() - responsável por replicar a seleção de uma cotação por fornecedor na view de por produtos
 * @param {Int} pos 
 * @param {String} aprovar 
 */
function swComportamentoMapas(pos, aprovar){
	if(undefined !== pos){
		let _forn = $(`#cnpjForn___${pos}`,$(`#dvShowMapaForn`)).text();
		$(`input[value='${_forn}']`, $(`#dvShowMapaItem`)).each(function(){
			let _id = $(this).attr("id").split('fornCnpj')[1];
			console.log(`${_id}`)
			if(aprovar === 'sim'){
				FLUIGC.switcher.setTrue($(`#selItemMapa${_id}`));
			}
			if(aprovar === 'nao'){
				FLUIGC.switcher.setFalse($(`#selItemMapa${_id}`));	
			}
			
		})
	}	
}
/**
 * @function parseItensSelecionados() - responsável por replicar as seleções de produtos/fornecedores da etapa 5 nas etapas seguintes.
 */
function parseItensSelecionados(){
    if($(`.selFornMapa`, $(`.bootstrap-switch-off `,$(`#dvShowMapaForn`))).length){
        let _pos = $(`.selFornMapa`, $(`.bootstrap-switch-off `,$(`#dvShowMapaForn`))).attr("id").split('___')[1];
       
        swComportamentoMapas(_pos, 'sim');
    }else{
        //Carregar modo onde itens sem vinculo com fornecedor
    }

}
//parseItensSelecionados()

/**
* @function loadSwitchs()  Chamada para inicialização dos switchs do form
* @param {vachar} --- classe -> classe do item
* @author {Jean Varlet}
*/
function loadSwitchs(classe){
	const nao = ['estimativaTotal', 'orcamentodisp','swPropostaBaliz', 'eventoSW', 'cancelAnalUABS', 'swAprovGerente' ];
	const sim = ['ajusteDaf', 'aprovAnalUABS', 'aprovaDaf'];
	$("."+classe).each(function(){      
		var id = $(this).attr("id");
		FLUIGC.switcher.init($(`#${id}`));
		nao.forEach((_id, i)=>{
			if(_id === nao[i]){
				FLUIGC.switcher.setFalse($(`#${_id}`));	
			}
		});
		sim.forEach((_id, i)=>{
			if(_id === nao[i]){
				FLUIGC.switcher.setTrue($(`#${_id}`));	
			}
		});
		if(id.split('___')[0] == 'selFornMapa'){
			FLUIGC.switcher.setFalse($("#"+id));
			FLUIGC.switcher.onChange("#"+id, function(event, state) {
				if (state === true) {
					$(".selFornMapa").each(function(){
						let _idx = $(this).attr("id")
						if( _idx != id){
							FLUIGC.switcher.setFalse($("#"+_idx));
							showDiv('observacoes')
							$("#gerarMovimentos").prop('disable', false);
							$(`#tipoMovimento`).val('fornecedor');				
						}
					});	
					swComportamentoMapas(id.split('___')[1], 'sim');	
				}else if (state !== true) {
					$("#gerarMovimentos").prop('disable', true);
					swComportamentoMapas(id.split('___')[1], 'nao');
				}
			});	
		}
	
    });
	FLUIGC.switcher.onChange("#aprovaDaf", function(event, state) {
	    if (state === true) {
			hideDiv('dvDAFSWAjuste','dvDAFAjuste','dvDAFCancela')
			$("#decisaoDecDAF").val('aprovado');
	    } else if (state !== true) {
			showDiv('dvDAFSWAjuste','dvDAFAjuste')
			$("#dvDAFCancela").fadeOut();
			FLUIGC.switcher.setTrue('#ajusteDaf')
	    	$("#decisaoDecDAF").val('ajuste');
	    }
	});
	FLUIGC.switcher.onChange("#swAprovGerente", function(event, state) {
	    if (state === true) {
			$("#decisaoGerenteAprov").val('sim');
	    } else if (state !== true) {
	    	$("#decisaoGerenteAprov").val('nao');
	    }
	});
	FLUIGC.switcher.onChange("#ajusteDaf", function(event, state) {
	    if (state === true) {
			showDiv('dvDAFSWAjuste','dvDAFAjuste')
			$("#dvDAFCancela").fadeOut();
	    	$("#decisaoDecDAF").val('ajuste');
	    } else if (state !== true) {
			showDiv('dvDAFSWAjuste','dvDAFCancela')
			$("#dvDAFAjuste").hide();
			$("#decisaoDecDAF").val('cancelar');
	    }
	});
	FLUIGC.switcher.onChange("#swPropostaBaliz", function(event, state) {
	    if (state === true) {
			$("#dvAnexos").fadeIn();
			$("#anexarProposta").val('sim');	
	    } else if (state !== true) {
	    	$("#dvAnexos").fadeOut();
			$("#anexarProposta").val('nao');
	    }
	});
	FLUIGC.switcher.onChange("#estimativaTotal", function(event, state) {
	    if (state === true) {
			$("#dvEstCusto").fadeIn();
			$("#informouValPrevisto").val('sim');
			calcEstCustoTotal();//Chamar também ao interagir com rateios---
	    } else if (state !== true) {
	    	let pos = $(this).attr("id").split('___')[1];
			$("#dvEstCusto").fadeOut();
			$("#informouValPrevisto").val('nao');
			$("#valorEstimativaGer").val('');
	    }
	});
	FLUIGC.switcher.onChange("#orcamentodisp", function(event, state) {
	    if (state === true) {
			$("#dvOrcDisp").fadeIn();
	    	$("#informouOrcPrevisto").val('sim');
	    } else if (state !== true) {
			$("#dvOrcDisp").fadeOut();
	    	$("#informouOrcPrevisto").val('nao');
	    	$("#valorOrcamentoGer").val('');
	    }
	});
	FLUIGC.switcher.onChange("#aprovUABS", function(event, state) {
	    if (state === true) {
			$("#dvInsereCotacoes").fadeIn();
			if(atividade == 5){
				hideDiv('divBtnEnviar');	
			}
			hideDiv('dv1ajusteUABS','dvCancelUABS')
			$("#decisaoAssUABS").val('aprovado');
			if($(".trCotacao:visible").length == 0){
				wdkAddChild("cotacoes");	
			}
	    } else if (state !== true) {
			hideDiv('dvInsereCotacoes','dvAjusteUABS')
			showDiv('dv1ajusteUABS','dvCancelUABS');
			if(atividade == 5){
				showDiv('divBtnEnviar');	
			}
			$("#decisaoAssUABS").val('cancelar');
	    	FLUIGC.switcher.setFalse('#ajusteUABS')
	    }
	});
	FLUIGC.switcher.onChange("#ajusteUABS", function(event, state) {
	    if (state === true) {
			$("#dvAjusteUABS").fadeIn();
			$("#dvCancelUABS").fadeOut();
			$("#decisaoAssUABS").val('ajuste');
			if($(".trCotacao:visible").length == 0){
				wdkAddChild("cotacoes");	
			}
	    } else if (state !== true) {
	    	$("#dvAjusteUABS").fadeOut();
			$("#dvCancelUABS").fadeIn();
			$("#decisaoAssUABS").val('cancelar');	
	    }
	});
	FLUIGC.switcher.onChange("#eventoSW", function(event, state) {
	    if (state === true) {
			$("#dvSelEvento").fadeIn();
			$("#eventoSWh").val('sim');
	    } else if (state !== true) {
	    	$("#dvSelEvento").fadeOut();
			$("#eventoSWh").val('nao');
	    }
	});
	FLUIGC.switcher.onChange("#cancelAnalUABS", function(event, state) {
	    if (state === true) {
			$("#dvAjustAnUABS").fadeOut();
			$("#dvCancelAnUABS").fadeIn();
			$("#decisaoAnalUABS").val('cancelar');
	    } else if (state !== true) {
	    	$("#dvAjustAnUABS").fadeIn();
			$("#dvCancelAnUABS").fadeOut();
			$("#decisaoAnalUABS").val('ajustar');
	    }
	});
	FLUIGC.switcher.onChange("#aprovAnalUABS", function(event, state) {
	    if (state === true) {
			hideDiv('dvSwitchCancUABS','dvCancelAnUABS','dvAjustAnUABS');
			$("#decisaoAnalUABS").val('sim');
			FLUIGC.switcher.setFalse("#cancelAnalUABS")
	    } /*else if (state !== true) {
			showDiv('dvAjustAnUABS','dvSwitchCancUABS')
			$("#dvCancelAnUABS").fadeOut();
			$("#decisaoAnalUABS").val('cancelar');
	    }*/
	    else if (state !== true) {
	    	$("#dvAjustAnUABS").fadeIn();
			$("#dvCancelAnUABS").fadeOut();
			$("#decisaoAnalUABS").val('ajustar');
	    }
	});
	
}
/** 
 * @function fnSwitchsUABS() Carregamento personalizado dos switchs para a etapa de avaliação da UABS.Considera se o orçamento disponível foi informado ou não.
 *  @author {Jean Varlet}
 *  @param {int} -> etapa - > etapa do processo
 *  @param {string} -> conteudoRateios - > sim/nao
 *  @param {string} -> orcamentodisp -> on/off 
 *  @param {string} -> valorEstimativa -> R$ X,XX
 *  @param {string} -> valorOrcamentoGer -> R$ X,XX
 */
function fnSwitchsUABS(etapa, conteudoRateios, orcamentodisp, valorEstimativa, valorOrcamentoGer  ){//Adicionar parse no JSON de conteudoRateios para avaliar se rateios informados
    loadSwitchs('switchsUABS');
	conteudoRateios = 'sim'
    if(conteudoRateios == 'sim'){
        FLUIGC.switcher.setTrue($("#projAcUABS"));        
    }else{
        FLUIGC.switcher.setFalse($("#projAcUABS"));    
    }
    if(orcamentodisp == 'on'){
        if(valorEstimativa != '' && valorEstimativa != null){
            if(valorOrcamentoGer != '' && valorOrcamentoGer != null){
                if(floatReais(valorOrcamentoGer) >= floatReais(valorEstimativa)){
                    FLUIGC.switcher.setTrue($("#saldoUABS"));     
                }else if(floatReais(valorOrcamentoGer) < floatReais(valorEstimativa)){
                    FLUIGC.switcher.setFalse($("#saldoUABS"));    
                }
            }    
        }
    }else{// Se saldo não foi informado ---
        
    }
	
	FLUIGC.switcher.setFalse($('#ajusteUABS'));
	
	if(etapa == 5){
		FLUIGC.switcher.setTrue($('#aprovUABS'));
        
        $("#dvInsereCotacoes").fadeIn();
		if(atividade == 5){
			hideDiv('divBtnEnviar');	
		}
		hideDiv('dv1ajusteUABS','dvCancelUABS')
		$("#decisaoAssUABS").val('aprovado');
		if($(".trCotacao:visible").length == 0){
			wdkAddChild("cotacoes");	
		}
	}	
    
	FLUIGC.switcher.onChange("#aprovUABS", function(event, state) {
	    if (state === true) {
		    $("#dvAjusteUABS").fadeOut();
            $("#descAjustUABS").val('');
            $("#decisaoAssUABS").val('aprovado'); 	
	    } else if (state !== true) {
	    	$("#dv1ajusteUABS").fadeIn();
            $("#decisaoAssUABS").val('cancelar');  	
	    }
	});  
    
    FLUIGC.switcher.setFalse($('#gerarContratoUABS'));
    FLUIGC.switcher.onChange("#gerarContratoUABS", function(event, state) {
	    if (state === true) {
            $("#geraContratoUABS").val('sim'); 	
	    } else if (state !== true) {
            $("#geraContratoUABS").val('nao');  	
	    }
	});
}
/** 
 * @function loadSwitchsCots() 22/09/2020 - Inicializar os swichts da área de cotações para os itens de compra
 * @param {varchar} - classe 
 * @author {Jean Varlet}
 */
function loadSwitchsCots(classe){
	let id;
	$("."+classe, $('.itensCompCot:last')).each(function(){
		 id = $(this).attr("id");
		FLUIGC.switcher.init($("#"+id));
		FLUIGC.switcher.setFalse($("#"+id));
		FLUIGC.switcher.onChange("#"+id, function(event, state) {
			if (state === true) {
				let pos = $(this).attr("id").split('___');
				$("#dvInDisponivel___"+pos[1]+"___"+pos[2]).fadeOut();
				$("#dvDisponivel___"+pos[1]+"___"+pos[2]).fadeIn();
			} else if (state !== true) {
				let pos = $(this).attr("id").split('___');
				$("#dvInDisponivel___"+pos[1]+"___"+pos[2]).fadeIn();
				$("#dvDisponivel___"+pos[1]+"___"+pos[2]).fadeOut();	
			}
		});
	});
}