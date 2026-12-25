/** 
*   @function checkRateio() - 16/09/2020 - Auxiliar de callModalFilhosRat() Checa o preenchimento dos campos do filho de rateio atual antes de adicionar um novo
*	@author{Jean Varlet}
*	@param {int} -> indexer -> posição do item de compra no formulário
*	@param {int} -> itemRat -> posição do item de rateio no modal
*/
function checkRateio(indexer, itemRat){
	let _retorno = true;
    $(".itemRateioModal",$("#itemRat___"+indexer+"___"+itemRat)).each(function(){
        let id = $(this).attr("id");
        if($("#"+id).val() == ''){
            $("#"+id).parent().addClass('has-error');
            toast('Erro!', 'O campo: <b>'+ $("#"+id).parent().text() + '</b> do item de rateio: <b>'+ itemRat+'</b> necessita ser preenchido.', 'danger');
            _retorno = false;
        }else{
            $("#"+id).parent().removeClass('has-error');
            $("#"+id).prop("readonly", true);//checar se é o melhor momento para bloquear---- 	 
        }
    });
	if(_retorno){
		$("#editRateio___"+indexer+"___"+itemRat).show();
		$("#editItem___"+indexer).show();
		$("#editItem___"+indexer).click(function(){
			$("#produtoRm___"+indexer).prop("readonly", false);	
			$("#especificacao___"+indexer).prop("readonly", false);	
			$("#valCustoAproxItem___"+indexer).prop("readonly", false);	
			$("#quantidade___"+indexer).prop("readonly", false);
			FLUIGC.switcher.disable("#custoAproxItem___"+indexer);	
		});
		
	}
	return _retorno;
}
/** 
* @function checkTotalRateioAdd() - 16/09/2020 - Auxiliar de callModalFilhosRat() Percorrer os filhos de rateios adicionados no modal e retorna a soma
* @author{Jean Varlet }
*/
function checkTotalRateioAdd(){
    let total = 0;
    $(".valRateio").each(function(){
        if($(this).val() != ''){
            total += floatReais($(this).val());    
        }  
    });
    return reais(total);
}
/** 
*   @function validateAll() - 16/09/2020 - Valida todas as regras antes de realizar o envio da solicitação. Acionada pelo botão enviar para todas as etapas do processo -
*	@author{Jean Varlet}
*	@param{int} - etapa 
*	@todo - Adicionar param para avaliar etapa atual e realizar somente checagens pertinentes a etapa.	
*/
function validateAll(etapa){
	$("#enviarbtn").prop("disabled", true);
	if(etapa == 0 || etapa == 4 || etapa == 12){
		if(saveProdutos()){
			if($("#informouValPrevisto").val() == 'sim' && $("#informouOrcPrevisto").val() == 'sim'){
				if($("#valorEstimativaGer").val() != ''){
					if($("#valorOrcamentoGer").val() != ''){
						if(floatReais($("#valorEstimativaGer").val()) > floatReais($("#valorOrcamentoGer").val())){
							toast('Atenção!', 'O Orçamento informado é menor que a estimativa de custo', 'warning');
							$("#enviarbtn").prop("disabled",false);
							return false;	
						}else{
							toast('Atenção!', 'O orçamento disponível não pode ser menor que a estimativa de custo', 'warning');
							$("#enviarbtn").prop("disabled",false);
							return true;
						}
					}else{
						toast('Atenção', 'Você selecionou informar o orçamento disponível para essa solicitação, mas não informou o valor.', 'warning');
						$("#enviarbtn").prop("disabled",false);
						return false;	
					}
				}else{
					toast('Atenção', 'Você selecionou informar uma estimativa geral de custo, porém não informou o valor.', 'warning');
					$("#enviarbtn").prop("disabled",false);
					return false;
				}	
			}else{
				return true;
			}
				
		}else{
			$("#enviarbtn").prop("disabled",false);
			return false;		
		}
		if(fnValidateProjAction()){

		}else{
			$("#enviarbtn").prop("disabled",false);	
		}
	}
	if(etapa == 5){// Assistente UABS --
		//parseItensFinal();
		if($(`#decisaoAssUABS`).val() === 'ajuste' || $(`#decisaoAssUABS`).val() === 'cancelar'){
			return true;
		}
		if($(`#decisaoAssUABS`).val() === 'aprovado'){
			if($(`#tipoMovimento`).val() === 'fornecedor' ||  $(`#tipoMovimento`).val() === 'item' ||  $(`#tipoMovimento`).val() === 'itens'){
				parseObs();
				cotacaoSelecionada();
				fnAvaliaOrcGer();
				return true;
			}else{
				return false;
			}
		}
	
	}
	if(etapa == 12){// Assistente UABS --
		if(saveProdutos()){
			return true;	
		}
			
	}
	if(etapa == 18){
		return true;
	}
	if(etapa == 25){
		if($("#decisaoAnalUABS").val() == 'ajustar'){
			if($("#justJustifUABS").val() == ''){
				$("#enviarbtn").prop("disabled", false);
				return false;
			}else{
				return true
			}
		}
		else{
			$("#enviarbtn").prop("disabled", false);
			return true;
		}
	}
	if(etapa == 29){
		parseObs();
		cotacaoSelecionada();
		setTimeout(function(){
			return true;
		},400)
	}
	if(etapa == 32){
		if($("#decisaoDecDAF").val() == 'ajuste'){
			if($("#dafJustAjuste").val() == ''){
				$("#enviarbtn").prop("disabled", false);
				return false;
			}else{
				return true;
			}
		}
		
		if($("#decisaoDecDAF").val() == 'cancelar'){
			if($("#dafJustCancelamento").val() == ''){
				$("#enviarbtn").prop("disabled", false);
				return false;
			}else{
				return true;
			}
		}
		
		return true;			
	}
	if(etapa == 38){
		
	}
	setTimeout(function(){
		$("#enviarbtn").prop("disabled", false);
	},2000)
}

/** 
 * @function fnValidateProjAction() - 21/09/2020 - Percorrer os itens de compra da solicitação checando se há  Projetos e ações adicionados.
 * @author{Jean Varlet}
 */
function fnValidateProjAction(){
    let counter = 0;
	if($(".item:visible").length){//Checa se pelo menos 1 filho foi adicionado (1 item de compra)
		$(".item:visible").each(function(){
			var pos = $(this).attr("id").split('___')[1];
			if(!$("tr", $("#bodyRateiostbl___"+pos)).length){
				counter += 1;
                $(".item:eq("+pos+")").addClass('danger');
			}
		})

	}else{//Caso não possua nenhum .item no form --
		toast('Atenção!', 'Para iniciar uma solicitação é necessário adicionar pelo menos 1 item de compra', 'warning');
		counter += 1;
	}
    if(counter > 0){
        return false;
    }else{
        return true;
    }
} 
/** 
 * @function fnAvaliaOrcGer() 24/09/2020 - Avalia se alguma das cotações inseridas possui um valor maior que o valor esperado. Quando o valor esperado é informado no início da sol.
 * @author {Jean Varlet} 
 */
function fnAvaliaOrcGer(){
    let valorOrcamento, saida ;
    if($("#orcamentodisp").is(":checked") && $("#inputCotacoes").val() == 'sim'){
        saida = 'nao';
        valorOrcamento = floatReais($("#valorOrcamentoGer").val());
        $(".valTotCot").each(function(){
            if(floatReais($(this).val()) > valorOrcamento){
                saida = 'sim';        
            } 
        })
    }else{
        saida = 'nao';
    }
    $("#solAprovGerenteValor").val(saida)//Saída decisão
}
/** 
 *  @function validaCotacao() - responsável por executar todas as validações para a última cotação inputada
 *  @author {Jean Varlet}
 *  @returns {Boolean} - true/false -
 */
function validaCotacao(){
	let _valid = true;
	if($('.entradaCotacao', $("#dvCotacoesFilhos")).length){// Checa se existem fornecedores adicionados/escolhidos --
		if(validaForncedorSel()){//Valida a seleção do fornecedor
			if(validaInputCot()){//Valida a seleção disponibilidade/preenchimento dos itens de cotação
				if(anexoCertidao()){
					console.log('Validou certidões')
				}else{
					_valid = false;	
				}
		   }else{
		   		_valid = false;
		   }
		}else{
			_valid = false;
		}
	}
    return _valid;
}
function anexoCertidao(){
    let retorno = true;
    let _pos = $(`.entradaCotacao:last`).attr("id").split("___")[1];
    if($(`#anexarCerts___${_pos}:visible`).length){
        if(!$(`#showCerts___${_pos}:visible`).length){
            toast('Atenção!', 'É necessário anexar as certidões do fornecedor antes de adicionar uma nova proposta.', 'warning')
            return false;
        }else if(!$(`.row`, $(`#showCerts___${_pos}:visible`)).length){
            return false;
        }else{
            return true;
        }
    }else{
        return true;
    }    
}
/**
 *  @function validaDataEntrega(indexer) - valida a data de entrega inserida no input de cotações
 * 	@author {Jean Varlet}
 *  @param {int} - indexer 
 */
function validaDataEntrega(indexer){
	let _pos = indexer.split('___')[1];
	let _retorno = true;
	if($("input",$("#EntPrevisCot___"+_pos)).val() != ''){
		if(!moment($("input",$("#EntPrevisCot___"+_pos)).val(), "DD/MM/YYYY").isAfter(moment())){
			toast('Atenção', 'A data de entrega não pode ser inferior a hoje.', 'warning');
			_retorno = false;
		}
		if(moment($("input",$("#EntPrevisCot___"+_pos)).val(), "DD/MM/YYYY").isAfter(moment($('input', $('#dataEntrega')).val(), "DD/MM/YYYY"))){
			toast('Atenção', 'A data de entrega da cotação: '+_pos+' é superior a data desejada.', 'warning');
			$('input', $("#EntPrevisCot___"+_pos)).addClass('has-error');
			_retorno = true;
		}
	}else{
		toast('Atenção!', 'Não esqueça de preencher a data de entrega da cotação.', 'warning');
		_retorno = false;
	}
	
	return _retorno;
}

/** 
 * @function validaValorTotalCot() - Checa o preenchimento do campo valor total do input de cotação
 * @author {Jean Varlet}
 */
function validaValorTotalCot(indexer){
	let _pos = indexer.split('___')[1];
	let _retorno = true;
	if($("#valTotCot___"+_pos).val() == '' || $("#valTotCot___"+_pos).val().indexOf('NaN') != -1 ){
		toast('Erro!', 'O valor total da cotação é inválido.', 'danger');
		_retorno = false;
	}
	return _retorno;
}
/** 
 * @function validaForncedorSel() - Valida os dados dos fornecedor selecionado na etapa de input de cotações
 * @author {Jean Varlet}
 * @returns {Boolean}
 */
 function validaForncedorSel(){
	let _retorno = true;
	$(".fornecedor",$(".entradaCotacao:last")).each(function(){
        let _id = $(this).attr("id");
        if($("#"+_id).val() == ''){
			_retorno = false;
            toast('Atenção!', 'Cheque os dados do fornecedor selecionado.', 'warning');
        }else{
             if(_id.indexOf('emailForn___') != -1 && $("#"+_id).val().indexOf('@') == -1 ){
				toast('Atenção!', 'O email inserido é inválido.', 'warning');
				_retorno = false;
            }
		}
		if(!validaDataEntrega(_id)){
			_retorno = false;	
		}
		if(!validaValorTotalCot(_id)){
			_retorno = false;
		}
	});
	return _retorno; 	
}
/** 
 * @function validaInputCot() - Valida o preenchimento das cotações por fornecedor na etapa de  input
 * @author {Jean Varlet}
 * @returns {Boolean} - true/false
 */
function validaInputCot(){
	let _index = $(".itensCompCot:last").attr("id").split('___')[1];
	let counter = $("tr", $("#itensCompCot___"+_index)).length;
	let arrError = [];
	for(let i = 1; i <= counter; i++){//Percorre os itens de cotação para o fornecedor da vez -- 
		let _pos = _index+'___'+i;
		if($("#dvDisponivel___"+_pos).is(":visible")){

			$("#qtdItemCot___"+_pos).parent().removeClass('has-error');

			if($("#qtdItemCot___"+_pos).val() == 0 || $("#qtdItemCot___"+_pos).val() == ''){

				arrError.push(`qtdItemCot___${_pos}`);
				//motivo = `quantidade`;
				_retorno == false;
			}

			$("#valItemCot___"+_pos).parent().removeClass('has-error');

			if($("#valItemCot___"+_pos).val() == 0 || $("#valItemCot___"+_pos).val() == 'R$ 0,00' ){
				
				arrError.push(`valItemCot___${_pos}`);

			}        
		}
		else if($("#dvInDisponivel___"+_pos).is(":visible")){//Div de seleção do motivo da insdisponibilidade do item de cotação -

			$("#motivoIndCot___"+_pos).parent().removeClass('has-error');

			if($("#motivoIndCot___"+_pos).val() == 'selecione'){

				arrError.push(`motivoIndCot___${_pos}`);
	
			}    
		}
	}
	if(arrError.length){
		let msg = 'Cheque os seguintes itens: '
		if(arrError.filter(a=> a.indexOf('motivoIndCot___') != -1).length){
			msg += 'É necessário informar o motivo de insdisponibilidade dos itens.';	
		}
		if(arrError.filter(a=> a.indexOf('qtdItemCot___') != -1).length){
			msg += ' É necessário informar a quantidade disponível para 1 ou mais itens dessa cotação.';
		}
		if(arrError.filter(a=> a.indexOf('valItemCot___') != -1).length){
			msg += ' É necessário informar o valor para 1 ou mais itens.';
		}
		toast(`Atenção`, msg, `danger`);
		return false;
	}
	return true;

}