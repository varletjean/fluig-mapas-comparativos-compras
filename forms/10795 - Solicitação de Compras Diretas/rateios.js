/** 
* @function addRateioClkBtn() - Avalia os dados do filho em questão e chama modalRat() para exibição do modal ---
* @author {Jean Varlet}
* @param {object} - html item
*/
function addRateioClkBtn(el){
	let indexer = el.id.split('___')[1];
    let itemRat = 1; 
	let quantidade = 1; 
	let custo, titulo;
	let modo = 'none';
	if($("#bodyRateiostbl___"+indexer).children().length){//Checa se já existem itens adicionados ao datatable de rateios do item em questão
		modo = 'itens';
		quantidade = $("#bodyRateiostbl___"+indexer).children().length;
	}
	if($("#produtoRm___"+indexer).val() == ''){// Se o item de compra não possuir um título - Item ainda ainda não selecionado ----
		titulo = 'Título do Produto não informado';
	}else{
		titulo = $("#produtoRm___"+indexer).val();
		$("#produtoRm___"+indexer).prop("readonly", true);
		$("#especificacao___"+indexer).prop("readonly", true);
		$("#valCustoAproxItem___"+indexer).prop("readonly", true);
		$("#quantidade___"+indexer).prop("readonly", true);
		$("#obsItem___"+indexer).prop("readonly", true);
		FLUIGC.switcher.disable("#custoAproxItem___"+indexer); //Bloqueia o switch decisor de alteração de preço e quantidade ---
		if($("#estadoCustoAprox___"+indexer).val() == 'sim'){	
			modalRat('sim', retValNecessario(1, indexer), 1, indexer,  titulo, 'full', modo) ;	
		}else{
			modalRat('nao', 'R$ 0,00', 1, indexer,  titulo, 'full', modo) ;
		}	
	}	
}
/**
 * @function retValNecessario() - Responsável por retornar o valor necessario para seleção de centro de custo
 * @param {Int} - quantidade - quantidade de itens existentes na tabela
 * @param {Int} - posicao - indexador do filho da tabela pai x filho
 */
function retValNecessario(quantidade, posicao){
    let total = 0;
    let necess = floatReais($(`#valorTotItemRat___${posicao}`).val());
    if(quantidade <= 1){
        $(`.valItemTblRat`, $(`#bodyRateiostbl___${posicao}`)).each(function(){
            total += floatReais($(this).text());
        });
        return reais(necess - total);    
    }
}
/** 
 * @function modalRat() -   Exibe modal para inserção de rateios para um determinado item de compra. Caso o param modo == itens, varre os itens existentes no datatable do item
* 	@author {Jean Varlet}
* 	@param {string} custoInformado ->sim/nao
* 	@param {String} custo-> custo necessário a ser apropriado;
* 	@param {Int} quantidade -> quantidade de itens existentes na tabela no momento do click;
* 	@param {Int} indexer -> posicao do item na tabela pai x filho;
* 	@param {String} titulo -> título do produto em questão;
* 	@param {String} modo -> modo de abertura do modal.
*/
function modalRat(custoInformado, custo, quantidade, indexer, titulo, size, modo){
	let content ='';
	let itemRat;
    if(quantidade){//Avalia se a quantidade de itens de rateio é maior q zero-- Avaliar --
		if(custoInformado != 'sim'){//Valida se existe informação de preço no campo do produto desejado --
			custo = 'R$ 0,00'; 
			checkRatPercent();
		}
		for(var i = 0; i < quantidade ; i++){
			itemRat = i + 1;
			content += '<div class="itemRat" id="itemRat___'+indexer+'___'+itemRat+'">'+
			'<h3 style:"color:blue;">Item de Rateio: '+itemRat+' </h3>'+
			'<hr>'+	
		      '<div class="col-md-1 col-sm-12 " >'+
		            '<i class="fluigicon fluigicon-trash icon-md btn btn-danger delRateio" style="cursor:pointer; margin-top:120px;" id="delRateio___'+indexer+'___'+itemRat+'" onclick="delItemRateio(this);"></i>'+
		      '</div><!--lixeira-->'+
		      '<div class="col-md-1 col-sm-12 " >'+
		            '		<i class="fluigicon fluigicon-pencil icon-sm btn btn-warning editRateiotbl" style="cursor:pointer;margin-top:120px;display:none; " id="editRateio___'+indexer+'___'+itemRat+'"></i>'+
		      '</div><!--lixeira-->'+
		      '<div class="col-md-10 ">'+  
		        '<div class="row">'+
		            '<div class="col-md-6 col-sm-12 form-group">'+
		                '<h3>Unidade</h3>'+
		                '<input type="text" name="unidadeRateio" id="unidadeRateio___'+indexer+'___'+itemRat+'" class="form-control unidadeRateio itemRateioModal">'+
		            '</div>'+
		            '<div class="col-md-6 col-sm-12 form-group">'+
		                '<h3>Projeto</h3>'+
		                '<input type="text" name="projetoRateio" id="projetoRateio___'+indexer+'___'+itemRat+'" class="form-control projetoRateio itemRateioModal">'+
		            '</div>'+
		        '</div><!--row-->'+
		        '<div class="row">'+
		            '<div class="col-md-6 col-sm-12 form-group">'+
		                '<h3>Ação</h3>'+
		                '<input type="text" name="acaoRateio" id="acaoRateio___'+indexer+'___'+itemRat+'" class="form-control acaoRateio itemRateioModal">'+
		            '</div>'+
		            '<div class="col-md-6 col-sm-12 form-group">'+
		                '<h3>Saldo da Ação</h3>'+
		                '<input type="text" name="saldoAcaoRateio" id="saldoAcaoRateio___'+indexer+'___'+itemRat+'" class="form-control itemRateioModal" readonly value="R$ 0,00">'+
		            '</div>'+
		        '</div><!--row-->'+
				'<div class="row">'+
					'<div class="col-md-3  form-group">'+
						'<h3>COD UNIDADE</h3>'+
						'<input type="text" name="codUnidade" id="codUnidade___'+indexer+'___'+itemRat+'" class="form-control codUnidade itemRateioModal" readonly>'+
					'</div>'+
					'<div class="col-md-3 col-sm-12 form-group">'+
						'<h3>Necessário</h3>'+
		                '<input type="text" name="valNecess" id="valNecess___'+indexer+'___'+itemRat+'" class="form-control valNecess itemRateioModal" value="'+custo+'" readonly>'+
					'</div>'+
		            '<div class="col-md-3 col-sm-12 form-group">'+
		                '<h3>Percentual Rateio</h3>'+
		                '<input type="number" name="percRateio" id="percRateio___'+indexer+'___'+itemRat+'" class="form-control percRateio itemRateioModal" min="0" max="100" value="0">'+
		            '</div>'+
		            '<div class="col-md-3 col-sm-12 form-group">'+
		                '<h3>Valor Rateio</h3>'+
		                '<input type="text" name="valRateio" id="valRateio___'+indexer+'___'+itemRat+'" class="form-control valRateio itemRateioModal" value="R$ 0,00" readonly>'+
		            '</div>'+
		        '</div><!--row-->'+
		     '</div>'+
			'<hr>'+
			'</div><!--itemRat___-->'; 	
		}	
	}
 	let conteudo = ''+
	'<div id="dvRateios">'+
	   content+
	'</div><!--dvRateios-->'+
	 '<div class="row">'+
				'<div class="col-md-12 col-sm-12 form-group">'+					
				//'	<button type="button" class="btn btn-warning form-control btnAddRat" style="margin-top:22px;" id="btnAddRat" name="btnAddRat" onclick="callModalFilhosRat();" >'+												
				//'	<i class="fluigicon fluigicon-money icon-sm" style="color:white; "></i><strong> &nbsp; Adicionar Projeto & Ação para esse item</strong> </button>	'+												
				'</div>'+											
	        '</div><!--row-->';
    FLUIGC.modal({
        title: titulo,
        content: conteudo,
        size: size,
        actions: [{
	        'label': 'Salvar',
	        'bind': 'data-open-modal',
    	},{
        'label': 'Fechar',
        'autoClose': true
   		 }]
    }, function (result, el, ev) { 	

	});
	$(".btn-primary", $(".modal-footer")).click(function(){//Click Save
		if(validaEntradaRateio(indexer)){
			if(modo != 'itens' && $("#bodyRateiostbl___"+indexer).children().length){//checa se existe alguma row na tabela, caso sim, remove e adiciona as novas. 
				$("#bodyRateiostbl___"+indexer).children().remove();	
			}
			$(".itemRat").each(function(){//Valida o preenchimento do item de rateio no modal
				let id = $(this).attr("id");
				let pos = id.split('itemRat___')[1];
				$('input', $('#'+id)).each(function(){
					if($(this).val() == ''){
						$(this).addClass('has-error');  
					}else{
						$(this).removeClass('has-error'); 
					}
				});
			   addRowRateioTbl(pos, $("#unidadeRateio___"+pos).val(),$("#projetoRateio___"+pos).val(),	$("#acaoRateio___"+pos).val(), $("#percRateio___"+pos).val(), $("#valRateio___"+pos).val(), $("#codUnidade___"+pos).val() );

			});
			setTimeout(function(){
				recalcTotalRateios(indexer);
				$(".delRateiotbl").click(function(){
					let _id = $(this).attr("id").split('delRateiotbl___')[1];
					$("#trRateiotbl___"+_id).remove();
					recalcTotalRateios(indexer);
					setTimeout(function(){
						if(custoInformado == 'sim'){
							if(totalApropriado(indexer) == $("#valorTotItemRat___"+indexer).val()){
                                console.log(`Valor alcaçado! Bloquear botão`);
								$("#addProjAcao___"+indexer).prop("disabled",true);	
							}
							/* Alterado Jean Varlet 26/03/2021 - 
							if($("#valorNecessario___"+indexer).val() == $("#valorTotItemRat___"+indexer).val()){
								$("#addProjAcao___"+indexer).prop("disabled",false);	
							}
							*/
							if(floatReais(totalApropriado(indexer)) < floatReais($("#valorTotItemRat___"+indexer).val())){
								$("#addProjAcao___"+indexer).prop("disabled",false);		
							}
						}else{
							$("#addProjAcao___"+indexer).prop("disabled",false);	
						}	
					},500)	
				});
				toast('Sucesso!', 'Rateios Adicionados.', 'success');
				$(".btn-default", $(".modal-footer")).click();
		   },500)
			setTimeout(function(){
				if($("#valorNecessario___"+indexer).val() == $("#valorTotItemRat___"+indexer).val()){$("#addProjAcao___"+indexer).prop("disabled",true); }		
			},1000)	
		}
		  		
	});
	for(var a = 0; a < quantidade; a++){//Ativa campos de seleção
		var _a = a + 1;
		var _posicao = indexer+'___'+_a;
		fnAutoComplete(_posicao );	
	}
	$(".percRateio").click(function(){//TODO: Ajustar evento de calculo de valores entre valor e percentual 
		let _itemRat = $(this).attr("id").split('___')[2];
		let _indexer = $(this).attr("id").split('___')[1];
		atualizaNecessario(_indexer, _itemRat, custoInformado, $('.valNecess:last').val());
	});
	$(".percRateio").blur(function(){
		if($(this).val() > 100){$(this).val('100');}
		let _itemRat = $(this).attr("id").split('___')[2];
		let _indexer = $(this).attr("id").split('___')[1];
		atualizaNecessario(_indexer, _itemRat, custoInformado, $('.valNecess:last').val());
		$(this).focus();//Retorna o foco para o campo de percentual sempre
	});	
}
/**
 * @function validaEntradaRateio() - avalia o percentual inserido no modal considerando os itens já existentes na tabela
 * @param {Int} posicao 
 * @returns 
 */
function validaEntradaRateio(posicao){
    let valorAdd = $(`.percRateio`).val();
    console.log(percentApropriado(posicao));
    if(parseInt(valorAdd) > 0){
        if((parseInt(valorAdd) + percentApropriado(posicao)) > 100){
            var _teto = 100 -  percentApropriado(posicao);
            $(`.percRateio`).val(_teto);
            $(`.percRateio`).blur();
            $(`.percRateio`).attr('data-toggle', 'popover');
            $(`.percRateio`).attr('title', 'Ajustei o percentual máximo pra você');
			$(`.percRateio`).popover();
			$(`.percRateio`).mouseover();

            toast('Atenção', 'O percentual informado é maior que o necessário para esse item!', 'warning');
            return false;    
        }
		if((parseInt(valorAdd) + percentApropriado(posicao)) <= 100){
           
            return true;    
        }
    }else{
    	toast('Atenção', 'O percentual informado não pode ser zero ou negativo!', 'warning');
        return false;
    }
    
    
}
/**
 * @function totalApropriado() - fn aux responsável por totalizar os itens na tabela
 * @param {Int} posicao 
 * @returns 
 */
function totalApropriado(posicao){
    var total = 0;
    var _total = $(".valItemTblRat:visible", $(`#dvTableRateios___${posicao}`)).each(function(){
        var valor = floatReais($(this).text().trim());
        total += valor;    
    })
    return reais(total);
}

/** 
 * @function checkRatPercent() -- Soma o percentual total selecionado de centros de custos e retorna menos 100% para o novo campo
 * @author {Jean Varlet} 
 */
 function checkRatPercent(){
    let _total = 0;
    $(".percRateio").each(function(){
        let _id = $(this).attr("id");
        if($("#"+_id).val() <= 100){ _total += parseInt($(this).val());  } 
    });
   var newVal =  100 -  _total;
   $(".percRateio:last").val(newVal);   
   $(".valNecess:last").val('R$ 0,00');   
}
/**
 * @function recalcTotalRateios() - responsável por recalcular o totalizador de valor de centros de custos adicionados
 * @param {Int} item 
 */
function recalcTotalRateios(item){
	console.log('recalcTotalRateios()->');
    let _total = 0;
	if($("tr", $("#bodyRateiostbl___"+item)).length){
		$("tr", $("#bodyRateiostbl___"+item)).each(function(){_total += floatReais($(".valItemTblRat", $(this)).text()); });
		if($("#valorTotItemRat___"+item).val() == ''){
			$("#valorTotItemRat___"+item).val(reais(_total));
		}  	
	}
}
/** 
 *  @function atualizaNecessario() - 16/09/2020 - Percorre os valores adicionados e subtrai do valor necessário.update 22/09/2020 - Jean Varlet - Added checkagem de saldo do centro de custo.
	@param {int} -> indexer -> item de compra
	@param {int} -> itemRat -> posição do item de rateio
	@param {varchar} -> custoInformado -> sim/nao
	@param {varchar} -> valorNecessario -> valor total necessário para o item de compra
	@author {Jean Varlet}
*/
function atualizaNecessario(indexer, itemRat, custoInformado, valorNecessario){
	let valorRateio = $("#valRateio___"+indexer+"___"+itemRat).val(); //Valor a ser comprometido --- 
	let saldoCC = $("#saldoAcaoRateio___"+indexer+"___"+itemRat).val(); //Saldo disponível do centro de custo selecionado
	valorNecessario = $("#valorTotItemRat___"+indexer).val(); // Jean Varlet - Para testes 07/09/2020 ----
	if(custoInformado == 'sim'){
		if(floatReais(saldoCC) >= floatReais(valorRateio)){
			if(floatReais(valorNecessario) >= floatReais(valorRateio) ){
				var stepPerc = floatReais(valorNecessario) / 100;
				var total = stepPerc * $("#percRateio___"+indexer+'___'+itemRat).val();
				$("#valRateio___"+indexer+'___'+itemRat).val(reais(total));		
			}if(floatReais(valorNecessario) < floatReais(valorRateio) ){
				toast('Atenção!', 'O valor informado é maior que o valor total necessário.', 'warning');
				$("#valRateio___"+indexer+'___'+itemRat).val(0);	
				$("#percRateio___"+indexer+'___'+itemRat).val(0);
			}
		}if(floatReais(saldoCC) < floatReais(valorRateio)){//Saldo do centro de custo inferior a necessidade!
			toast('Atenção!', 'Não há saldo suficiente nesse centro de custo', 'warning');
			$("#valRateio___"+indexer+'___'+itemRat).val(0);	
			$("#percRateio___"+indexer+'___'+itemRat).val(0);
		}
			
	}if(custoInformado == 'nao'){
		if(floatReais(saldoCC) > 0){
			$("#valRateio___"+indexer+'___'+itemRat).prop('readonly', true);
		}
		if(floatReais(saldoCC) == 0){// Saldo do CC zerado
			$("#valRateio___"+indexer+'___'+itemRat).prop('readonly', true);
			toast('Atenção!', 'O Centro de custo selecionado está zerado.', 'warning');
		}
	}
}
/** 
 * @function addRowRateioTbl() - Adiciona os itens de rateio selecionados no modal para o datatable de rateios do item
 * @author {Jean Varlet}
 * @param {int} - posicao
 * @param {string} - unidade 
 * @param {string} - projeto
 * @param {string} - percentual
 * @param {string} - valor
 * @param {string} - codUnidade
 */
function addRowRateioTbl(posicao, unidade, projeto, acao, percentual, valor, codUnidade){//TODO: Alterar - atualmente só valida caso exista apenas uma row de 100%
	/* Jean Varlet - 26/03/2021 substituído por percentApropriado()
	if(percentual == 0 || percentual == '0'){
		percentual = '100';
		$("#addProjAcao___"+posicao.split('___')[0]).prop('disabled', true);
	}
	*/
	var _indx = $('tr', $("#bodyRateiostbl___"+posicao.split('___')[0])).length + 1;
	var _posicao = `${posicao.split("___")[0]}___${_indx}`;
	$("#bodyRateiostbl___"+posicao.split('___')[0]).append(''+
        '<tr id="trRateiotbl___'+_posicao+'">'+
        '    <td>'+
        '      <i class="fluigicon fluigicon-trash icon-sm btn btn-danger delRateiotbl" style="cursor:pointer;" id="delRateiotbl___'+_posicao+'" ></i>'+
        '    </td>'+
        '    <td class="unidadeTbl dataTableRateios">'+
                unidade+
        '    </td>'+
        '    <td class="projetoTbl dataTableRateios">'+
                projeto+
        '    </td>'+
        '    <td class="acaoTbl dataTableRateios">'+
                acao+
        '    </td>'+
        '    <td class="percentualTbl dataTableRateios" id="percentualTbl___'+_posicao+'">'+
                percentual+
        '    </td>'+
        '    <td class="valItemTblRat dataTableRateios">'+
                valor+
        '    </td>'+
		'    <td class="codUnidadeTbl dataTableRateios" style="display:none;">'+
				codUnidade+
        '    </td>'+
        '</tr>'
	)
	/* Jean Varlet - 26/03/2021 substituído por percentApropriado()
	if(percentual == '100'){
		$("#addProjAcao___"+posicao.split('___')[0]).prop('disabled', true);
	}
	*/
	if(percentApropriado(posicao.split('___')[0]) === 100){
		$("#addProjAcao___"+posicao.split('___')[0]).prop("disabled",true);	
	}else if(percentApropriado(posicao.split('___')[0]) < 100){
		$("#addProjAcao___"+posicao.split('___')[0]).prop("disabled",false);		
	}else if(percentApropriado(posicao.split('___')[0]) > 100){
		toast('Atenção!', `Os rateios do item ${parseInt(posicao.split('___')[0])+1} ultrapassou percentual máximo`, 'warning');
		$("#addProjAcao___"+posicao.split('___')[0]).prop("disabled",false);		
	}
	if(totalApropriado(posicao.split('___')[0]) == $("#valorTotItemRat___"+posicao.split('___')[0]).val()){ //Calcula o bloqueio por totalizador financeiro
		console.log(`Valor alcaçado! Bloquear botão`);
		$("#addProjAcao___"+posicao.split('___')[0]).prop("disabled",true);	
	}
}
/**
 * @function percentApropriado() - responsável por retonar no totalizador de percentual de itens na tabela
 * @param {Int} posicao 
 * @returns 
 */
function percentApropriado(posicao){
    var total = 0;
    var _total = $(".percentualTbl:visible", $(`#dvTableRateios___${posicao}`)).each(function(){
        var valor = parseInt($(this).text().trim());
        total += valor;    
    })
    return total;
}
/** 
 * @function callModalFilhosRat()  - Jean Varlet - 16/09/2020 - Avalia a chamada para adicionar novos filhos para inserção de novos rateios no modal.
 * @author {Jean Varlet}
 */
function callModalFilhosRat(){
	let indexer = $(".itemRat:last").attr("id");
	let next = parseInt(indexer.split('___')[2]) + 1;
	let custoInformado = 'nao';
	let custo = 0;
	let quantidade = 0;
	let faltante = 0;
	if(checkRateio($(".itemRat:last").attr("id").split('___')[1], $(".itemRat:last").attr("id").split('___')[2] )){//Checa o preenchimento
		if($(".valNecess:last").val() != '' && $(".valNecess:last").val() != 'R$ 0,00'){//Avaliação de custo - Se informado ---
			custoInformado = 'sim';
			if(floatReais($(".valNecess:last").val()) > floatReais(checkTotalRateioAdd())){//Compara o valor necessário com o valor já selecionado
				custo = checkTotalRateioAdd(); // Retorna o somatório de todos os valores adicionados no modal --
				faltante = reais(floatReais($(".valNecess:last").val()) - floatReais(checkTotalRateioAdd())) ;
				modalFilhosRateios(indexer.split('___')[1], next, custoInformado, custo,  faltante);		
			}else if(floatReais($(".valNecess:last").val()) == floatReais(checkTotalRateioAdd())){//Valor necessário atingido.
				modalFilhosRateios(indexer.split('___')[1], next, custoInformado, custo,  'R$ 0,00');
			}else if(floatReais($(".valNecess:last").val()) < floatReais(checkTotalRateioAdd())){ // Valor ultrapassado
				toast('Atenção!', 'O valor total dos rateios não pode ser maior que o valor necessário.', 'warning');	
			}
		}else{
			modalFilhosRateios(indexer.split('___')[1], next, custoInformado, custo,  faltante);	
		}
	}

}
/** 
 * @function calcEstCustoTotal() - 16/09/2020 - Percorre os valores de estimativa de custo dos items de compra adicionados e retorna o valor total para o campo de estimativa de custo.
 * @author {Jean Varlet}
 */
function calcEstCustoTotal(){
    let total = 0;
    $(".valorNecessario").each(function(){
        let id = $(this).attr("id");
        if($("#"+id).val() != ''){
            total = total + floatReais($("#"+id).val());    
        }
    })
    $("#valorEstimativaGer").val(reais(total));
}
/**
 *  @function modalFilhosRateios() - Adiciona campos para inserção de registro de rateio
*   @author {Jean Varlet}
* 	@param {int} - indexer
* 	@param {int} - itemRat
* 	@param {boolean} - custoInformado sim/nao
* 	@param {varchar} - custo/valor/preço do item - formato R$ 0,00 
*/
function modalFilhosRateios(indexer, itemRat, custoInformado, custo,  faltante){
	let appendar = 'nao';
	let posicao = indexer+"___"+itemRat;
	let necessario = 0;
	if(custoInformado == 'sim'){
		if(faltante == 'R$ 0,00'){
			$("#btnAddRat").prop("disabled", true);
			appendar = 'nao';
			toast('Sucesso', 'Os Rateios foram inseridos com sucesso.', 'success');
		}else{
			appendar = 'sim';		
		}
	}else{// Custo não informado - Considerar apenas o rateio 
		appendar = 'sim';
	}
	if(appendar == 'sim'){
		$('.modal-body').css("max-height", window.innerHeight / 1.7 + 'px');
		$("#dvRateios").append(''+
		'<div class="itemRat" id="itemRat___'+indexer+'___'+itemRat+'">'+
		'<h3 style:"color:blue;">Item de Rateio: '+itemRat+' </h3>'+
		'<hr>'+
	      '<div class="col-md-1 col-sm-12 " >'+
	            '<i class="fluigicon fluigicon-trash icon-md btn btn-danger delRateio" style="cursor:pointer; margin-top:120px;" id="delRateio___'+indexer+'___'+itemRat+'" onclick="delItemRateio(this);"></i>'+
	      '</div><!--lixeira-->'+
	      '<div class="col-md-1 col-sm-12 " >'+
	            '		<i class="fluigicon fluigicon-pencil icon-sm btn btn-warning editRateiotbl" style="cursor:pointer;margin-top:120px;display:none; " id="editRateio___'+indexer+'___'+itemRat+'"></i>'+
	      '</div><!--lixeira-->'+
	      '<div class="col-md-10 ">'+  
	        '<div class="row">'+
	            '<div class="col-md-6 col-sm-12 form-group">'+
	                '<h3>Unidade</h3>'+
	                '<input type="text" name="unidadeRateio" id="unidadeRateio___'+indexer+'___'+itemRat+'" class="form-control unidadeRateio itemRateioModal">'+
	            '</div>'+
	            '<div class="col-md-6 col-sm-12 form-group">'+
	                '<h3>Projeto</h3>'+
	                '<input type="text" name="projetoRateio" id="projetoRateio___'+indexer+'___'+itemRat+'" class="form-control projetoRateio itemRateioModal">'+
	            '</div>'+
	        '</div><!--row-->'+
	        '<div class="row">'+
	            '<div class="col-md-6 col-sm-12 form-group">'+
	                '<h3>Ação</h3>'+
	                '<input type="text" name="acaoRateio" id="acaoRateio___'+indexer+'___'+itemRat+'" class="form-control acaoRateio itemRateioModal">'+
	            '</div>'+
	            '<div class="col-md-6 col-sm-12 form-group">'+
	                '<h3>Saldo da Ação</h3>'+
	                '<input type="text" name="saldoAcaoRateio" id="saldoAcaoRateio___'+indexer+'___'+itemRat+'" class="form-control itemRateioModal" readonly value="R$ 0,00">'+
	            '</div>'+
	        '</div><!--row-->'+
	        '<div class="row">'+
				'<div class="col-md-3  form-group">'+
					'<h3>COD UNIDADE</h3>'+
	                '<input type="text" name="codUnidade" id="codUnidade___'+indexer+'___'+itemRat+'" class="form-control codUnidade itemRateioModal" readonly>'+
				'</div>'+
				'<div class="col-md-3  form-group">'+
					'<h3>Necessário</h3>'+
	                '<input type="text" name="valNecess" id="valNecess___'+indexer+'___'+itemRat+'" class="form-control valNecess itemRateioModal" readonly>'+
				'</div>'+
	            '<div class="col-md-3 col-sm-12 form-group">'+
	                '<h3>Percentual Rateio</h3>'+
	                '<input type="number" name="percRateio" id="percRateio___'+indexer+'___'+itemRat+'" class="form-control percRateio itemRateioModal" min="0" max="100" value="0">'+
	            '</div>'+
	            '<div class="col-md-3 col-sm-12 form-group">'+
	                '<h3>Valor Rateio</h3>'+
	                '<input type="text" name="valRateio" id="valRateio___'+indexer+'___'+itemRat+'" class="form-control valRateio itemRateioModal" value="R$ 0,00" readonly>'+
	            '</div>'+
	        '</div><!--row-->'+
	       
	     '</div>'+
			'<hr>'+
		'</div><!--itemRat___-->'
		);	
	}
	if(custoInformado == 'sim'){
		if(itemRat == 1){
			$("#valNecess___"+indexer+'___'+itemRat).val(custo);	
		}else if(itemRat > 1 ){
			var _itemRatAnt = parseInt(itemRat) - 1 ;
			$("#valNecess___"+indexer+'___'+itemRat).val($("#valNecess___"+indexer+'___'+_itemRatAnt).val());
		}
		else{
			if($('.valNecess:last').val() != ''){
				$("#valNecess___"+indexer+'___'+itemRat).val($('.valNecess:last').val());	
			}	
		}
	}else{
		checkRatPercent();
	}
	$(".percRateio").click(function(){
		let _itemRat = $(this).attr("id").split('___')[2];
		let _indexer = $(this).attr("id").split('___')[1];
		atualizaNecessario(_indexer, _itemRat, custoInformado, $('.valNecess:last').val());	
	});
	$(".percRateio").blur(function(){
		let _itemRat = $(this).attr("id").split('___')[2];
		let _indexer = $(this).attr("id").split('___')[1];
		atualizaNecessario(_indexer, _itemRat, custoInformado, $('.valNecess:last').val());	
	});
	fnAutoComplete(posicao);
	return true;
}
/** 
 * @function delItemRateio() - 16/09/2020 - Remove item de rateio ao clicar no BTN lixeira
	@param {object} - Item/Linha de rateio -
	@author {Jean Varlet}
 */
function delItemRateio(el){
    let pos = el.id.split('delRateio___')['1'];
    $("#itemRat___"+pos).remove();
}
/** 
 * @function fnAutoComplete() - Listagem de Unidades no modal de seleção de rateios
 * @author {Jean Varlet}
 * @param {int} - posição do elemento
 */
function fnAutoComplete(posicao){
	var autoCompleteProj, autocompleteAcao;
	var autoCompletUnd = FLUIGC.autocomplete('#unidadeRateio___'+posicao, {//Seleção da unidade -------
	    highlight: true,
	    minLength: 0,
	    hint: true,
	    searchTimeout: 100,
	    type: 'tagAutocomplete',
	    name: 'dsUnidade',
	    tagClass: 'tag-warning',
	    maxTags: 1,
	    allowDuplicates: false,
	    displayKey: 'UNIDADE',
	    source: {
	        url: "/api/public/ecm/dataset/search?datasetId=dsUnidade&searchField=UNIDADE&",
	        limit: 10,
	        offset: 100,
	        limitKey: 'limit',
	        patternKey: 'searchValue',
	        root: 'content'
	    },
	    onMaxTags: function(item, tag) {
	    },
	    tagMaxWidth: 220
	}, function(err, data) {
	    if(err) {
	    }else{
		}
	}); 
	autoCompletUnd.on('fluig.autocomplete.itemAdded', function(result){
		carregaProj(result.item.CODUND, posicao );
	}).on('fluig.autocomplete.itemRemoved', function(result){
		if (autoCompleteProj){
			autoCompleteProj.destroy();	
			$('#projetoRateio___'+posicao).val('')
		}		
	});
	function carregaProj(Und, posicao){
		let urlRest = "/api/public/ecm/dataset/search?datasetId=dsProjeto&searchField=PROJETO&";
		let urlUnd = 'likeField=CODUND&likeValue=';		
		if (Und !== ''){
			urlRest = urlRest + urlUnd + Und + '&'
		}
	    autoCompleteProj = FLUIGC.autocomplete('#projetoRateio___'+posicao, {//Seleção do projeto --------------------
			highlight: true,
			minLength: 0,
			hint: true,
			searchTimeout: 100,
			type: 'tagAutocomplete',
			name: 'dsProjeto',
			tagClass: 'tag-warning',
			maxTags: 1,
			allowDuplicates: false,
			displayKey: 'PROJETO',
			source: {
				url: urlRest,
				limit: 10,
				offset: 0,
				limitKey: 'limit',
				patternKey: 'searchValue',
				root: 'content'
			},
			onMaxTags: function(item, tag) {
			},
			tagMaxWidth: 220
		}, function(err, data) {
			if(err) {
			}else{
			}
		});
		autoCompleteProj.on('fluig.autocomplete.itemAdded', function (result){
			carregaAcao(result.item.CODPROJETO, result.item.CODUND, posicao)
		}).on('fluig.autocomplete.itemRemoved', function (result){
			if(autocompleteAcao) {
				autocompleteAcao.destroy();
			}
			$('#modalRatProjetoCod').val('')
			$('#modalRatAcaoCod').val('')
		})
	}// fim -> carregaProj()
	function carregaAcao(Proj, Und, posicao){
		let urlRest = "/api/public/ecm/dataset/search?datasetId=dsAcao&searchField=ACAO&";
		let urlUnd = 'likeField=CODUND&likeValue=';
		let urlProj = 'likeField=CODPROJETO&likeValue=';
		if (Proj !== ''){
			urlRest = urlRest + urlUnd + Und + '&' + urlProj + Proj + '&'
		}
		autocompleteAcao = FLUIGC.autocomplete('#acaoRateio___'+posicao, {//Seleção da Ação ------------------------
			source: {
				url: urlRest,
				patternKey: "searchValue",
				limit: 100,
				root: "content"
			},
			highlight: true,
			displayKey: 'ACAO',
			tagClass: 'tag-warning',
			type: 'tagAutocomplete',
			minLength: 0,
			searchTimeout: 100,
			maxTags: 1,
			tagMaxWidth: 500
		}, function (err, data){
			if (err) {
				
			} else {
				
			}
		})
		autocompleteAcao.on('fluig.autocomplete.itemAdded', function (result){
			$("#codUnidade___"+posicao).val(result.item.CODUNIDADE);
			fAnalisaSaldoOrcamento(posicao, result.item.CODUNIDADE, parseInt($("input", $("#dataEntrega")).val().split('/')[1]), parseInt($("input", $("#dataEntrega")).val().split('/')[2]))
		}).on('fluig.autocomplete.itemRemoved', function (result){
			$('#modalRatAcaoCod').val('')
			$('#modalSaldoAcao').val('0,00')
		})
	}
	
}
/** 
 * @function fAnalisaSaldoOrcamento() - consulta o saldo de orçamento disponível para a unidade, projeto e ação selecionados no modal de inserção de rateios. 
 * @author {Marcos Silva}
 * @param {string} posicao 
 * @param {string} cc 
 * @param {string} mes 
 * @param {string} ano 
 */
function fAnalisaSaldoOrcamento (posicao,cc,mes,ano){
	if (cc != "") {
		let c1 = DatasetFactory.createConstraint("CODCCUSTO", cc, cc, ConstraintType.MUST);
		let c2 = DatasetFactory.createConstraint("ANO", ano, ano, ConstraintType.MUST);
		let c3 = DatasetFactory.createConstraint("MES", mes, mes, ConstraintType.MUST);
		let constraints   = new Array(c1,c2,c3);
		let dataset         = DatasetFactory.getDataset("dsSaldoOrcamento", null, constraints, null);
		let row             = dataset.values[0];
		if (row == null){ 
			var erro = "Não existe informação de orçamento para o Centro de Custo (Projeto/Ação) " + cc + "!";
			toast('Erro!', erro, 'danger');
		}
		else {
			var vlrsaldo = row["SALDODISPONIVEL"];
			vlrsaldo = parseFloat( vlrsaldo );
			$("#saldoAcaoRateio___"+posicao).val(reais(vlrsaldo));
		}	
	}
}






