/**
 * @function fnInciaCamposCot() - Inicia campos de valor, quantidade e valor total para inserção de contações
 * @param{int} -> posição do item pai x filho
 * @author{Jean Varlet}
 */
function fnInciaCamposCot(index){
	$(".qtdItemCot").click(function(){
		let _i = $(this).attr("id").split('___')[1];
		if($("#valItemCot___"+_i).val() == ''){
			$("#valItemCot___"+_i).val(reais(0));	
		}
		recalcCot(_i, $(`#tipoForn___${index}`).val());
	});
	$(".qtdItemCot").blur(function(){
		let _i = $(this).attr("id").split('___')[1];
		if($("#valItemCot___"+_i).val() == ''){
			$("#valItemCot___"+_i).val(reais(0));	
		}
		recalcCot(_i, $(`#tipoForn___${index}`).val());
	})
	$(".valItemCot").blur(function(){
		let _i = $(this).attr("id").split('___')[1];
		if(!isMoneyFormat($(this).val())){
			$(this).val(reais($(this).val()));   
		}
		recalcCot(_i, $(`#tipoForn___${index}`).val());
	})
	FLUIGC.calendar('#EntPrevisCot___'+index , {pickDate: true, pickTime: false, useCurrent: false});		
}
/**
 * @function recalcCot() - totaliza os itens informados em uma entrada de cotação
 * @param {String} indexer 
 * @param {String} tipo
 */
function recalcCot(indexer, tipo){
    let _totalizador = 0;
    $(".qtdItemCot", $("#itensCompCot___"+indexer)).each(function(){
		let _idItem = $(this).attr("id").split('qtdItemCot___')[1];
		if($("#itemDispCot___"+_idItem).is(":checked")){
			let _temp = parseInt($("#qtdItemCot___"+_idItem).val()) * floatReais($("#valItemCot___"+_idItem).val());
        	_totalizador += _temp;
		}
        
    })
	if(tipo == 'juridica'){
		$("#valTotCot___"+indexer).val(reais(_totalizador));    
    	$("#somatorio___"+indexer).val(reais(_totalizador));  
	}
	if(tipo == 'fisica'){
		var somatorio = ((_totalizador / 100) * 20) + _totalizador ;
		$("#valTotCot___"+indexer).val(reais(somatorio));    
    	$("#somatorio___"+indexer).val(reais(_totalizador));  	
	}
      
}

/**
 * @function fnAppendItemCompra() -  16/09/2020 - Appenda itens de compra na table itensCompCot
	@param {int} indexer -> ordem de input de cotações--
	@param {varchar} titulo -> titulo de input de cotações--
	@param {varchar} especificacao -> especificacao de input de cotações--
	@param {int} quantidade -> quantidade de input de cotações--
	@param {int} idprod -> 
 */
function fnAppendItemCompra(indexer, pos, titulo, especificacao, quantidade, idprod){
	pos = pos +1;
	$("#itensCompCot___"+indexer).append(
		'<tr>'+
		'	<td>'+
		'		<div class="row">'+
		'			<div class="col-md-1 col-sm-2 form-group">'+
		'				<h4 id="idprod___'+indexer+'___'+pos+'">'+idprod+'</h4>'+
		'			</div>'+
		'			<div class="col-md-7 col-sm-10 form-group">'+
		'				<h4 id="tituloItem___'+indexer+'___'+pos+'">'+titulo+'</h4>'+
		'			</div>'+
		'			<div class="col-md-2 col-sm-2 form-group" style="text-align:center;">'+
		'				<h4 id="qtdItem___'+indexer+'___'+pos+'">'+quantidade+'</h4>'+
		'			</div>'+
		'			<div class="col-md-2">'+
		'				<input class="cotSwitchs" id="itemDispCot___'+indexer+'___'+pos+'"   type="checkbox" data-on-color="success" data-off-color="danger" data-on-text="Sim" '+
		'				data-off-text="Não"  	data-animate="true"  checked="false"  data-size="large">'+
		'			</div>'+
		'		</div><!--row-->'+
		'		<div class="row">'+
		'			<div class="col-md-1"></div>'+
		'			<div class="col-md-6 col-sm-8 form-group">'+
		'				<h4>Especificação do Item de Compra</h4>'+
		'				<h4>'+especificacao+'</h4>'+
		'			</div>'+
		'			<div class="col-md-5">'+
		'				<div class="row">'+
		'					<div class="col-md-12 form-group">'+
		'				<div class="row" id="dvDisponivel___'+indexer+'___'+pos+'" style="display:none;">'+
		'					<div class="col-md-2  form-group">'+
		
		'					</div>'+
		'					<div class="col-md-4 col-sm-12 form-group">'+
		'						<h4>Quantidade:</h4>'+
		'						<input type="number" id="qtdItemCot___'+indexer+'___'+pos+'"  class="form-control qtdItemCot" min="0" max="99999" value="'+quantidade+'">'+
		'					</div>'+
		'					<div class="col-md-6 col-sm-12 form-group">'+
		'						<h4>Valor Unitário</h4>'+
		'						<input type="text"  id="valItemCot___'+indexer+'___'+pos+'" class="form-control valItemCot" value="R$ 0,00">'+
		'					</div>'+
		'				</div><!--row-->'+
		'				<div class="row" id="dvInDisponivel___'+indexer+'___'+pos+'">'+
		'					<div class="col-md-2 form-group"></div>'+
		'					<div class="col-md-10 col-sm-12 form-group">'+
		'						<select name="motivoIndCot" id="motivoIndCot___'+indexer+'___'+pos+'" class="form-control">'+
		'							<option value="selecione">Selecione o motivo</option>'+
		'							<option value="indisponivel">Produto Indisponível</option>'+
		'							<option value="especificacao">Especificação não atendida</option>'+
		'							<option value="problemasEspecificacao">Problemas na Especificação</option>'+
		'						</select>'+
		'					</div>'+
		
		'				</div><!--row-->'+
		'					</div>'+
		'				</div><!--row-->'+

		'			</div>'+
		'		</div><!--row-->'+
		
		'	</td>'+
		'</tr>'
	
	)

}
/**
 * @function addItemCotacao() -  23/09/2020 - Adiciona itens de cotação na div #dvCotacoesFilhos 
 * @author {Jean Varlet}
*/
function addItemCotacao(){
	let index = 1;
	if($(".entradaCotacao").length){
		index = parseInt($(".entradaCotacao:last").attr("id").split('___')[1]) + 1;
	}
	$("#dvCotacoesFilhos").append(
	//'<div class="itemCotacao" id="itemCotacao___'+index+'">'+	
	'<div class="entradaCotacao" id="entradaCot___'+index+'">'	+
	'	<div class="row">'+
	'		<div class="col-md-1"></div>'+
	'		<div class="col-md-10"><hr></div>'+
	'		<div class="col-md-1"></div>'+
	'	</div><!--row-->'+
	'	<div class="row">'+
	'		<div class="col-md-1"></div>'+
	'		<div class="col-md-3">'+
	'			<h3>Proposta: '+index+'</h3>'+
	'		</div>'+
	'		<div class="col-md-6"></div>'+
	'		<div class="col-md-1">'+
	'      		<i class="fluigicon fluigicon-trash icon-sm btn btn-danger delCotacao" style="cursor:pointer;" id="delCotacao___'+index+'" ></i>'+
	'		</div>'+
	'		<div class="col-md-1"></div>'+
	'	</div><!--row-->'+
	'	<div class="row">'+
	'		<div class="col-md-1"></div>'+
	'		<div class="col-md-10"><hr></div>'+
	'		<div class="col-md-1"></div>'+
	'	</div><!--row-->'+
	'	<div class="row" >'+
	'		<div class="col-md-1"></div>'+
	'		<div class="col-md-10 col-sm-12 ">'+
	'			<h4>informe o CNPJ do Fornecedor</h4>'+
	' 			<input type="text" id="selCNPJForn___'+index+'"  class="form-control basicAutoSelect fornecedor"> '+
	'		</div>'+
	'		<div class="col-md-1"></div>'+
	'	</div><!--row-->'+
	'	<div class="row">'+
	'		<div class="col-md-1"></div>'+
	'		<div class="col-md-10 col-sm-12">'+
	'			<h4> Razão Social</h4>'+
	'			<input type="text" id="razaoForn___'+index+'"  class="form-control fornecedor" readonly>'+
	'		</div>'+
	'		<div class="col-md-1"></div>'+
	'	</div><!--row-->'+
	'	<div class="row">'+
	'		<div class="col-md-1"></div>'+
	'		<div class="col-md-10 col-sm-12">'+
	'			<h4> Nome Fantasia</h4>'+
	'			<input type="text" id="fantasiaForn___'+index+'"  class="form-control fornecedor" readonly>'+
	'		</div>'+
	'		<div class="col-md-1"></div>'+
	'	</div><!--row-->'+
	'	<div class="row">'+
	'		<div class="col-md-1"></div>'+
	'		<div class="col-md-5 col-sm-12 ">'+
	'			<h4>E-mail do Fornecedor:</h4>'+
	'			<input type="text" id="emailForn___'+index+'"  class="form-control emailForn fornecedor" >'+	
	'		</div>'+
	'		<div class="col-md-5 col-sm-12 ">'+
	'			<h4>CODCFO</h4>'+
	'			<input type="text" id="codcfo___'+index+'"  class="form-control fornecedor" readonly>'+	
	'		</div>'+
	'		<div class="col-md-1"></div>'+
	'	</div><!--row-->'+
	'</div><!--entradaCotacao-->'+
	
	'<div class="row" id="dvCotacao___'+index+'">'+
	'	<div class="col-md-1"></div>'+
	'	<div class="col-md-10">'+

		'<div class="row" style="margin-top:12px;" > '+
		//'	<div class="col-md-1"></div>'+
		'	<div class="table col-md-12 col-sm-12" class="table-responsive">'+
		'		<table class="table table-bordered table-striped">'+
		'			<thead>'+
		'				<tr>'+
		'					<td>'+
		'						<div class="row">'+
		'							<div class="col-md-1"></div>'+
		'							<div class="col-md-7 col-sm-8 form-group">'+
		'								<h4>Item de Compra <i class="fluigicon fluigicon-shopping-cart icon-sm info"></i></h4>'+
		'							</div>'+
		'							<div class="col-md-2 col-sm-2 form-group">'+
		'								<h4>Quantidade</h4>'+
		'							</div>'+
		'							<div class="col-md-2">'+
		'								<h4>Disponível?</h4>'+
		'							</div>'+
		'						</div><!--row-->'+
		'					</td>'+
		'					'+
		'				</tr>'+
		'			'+
		'			</thead>'+
		'			<tbody id="itensCompCot___'+index+'"  class="itensCompCot">'+
		'			'+
		'			'+
		'			</tbody>'+
		'		'+
		'		</table>'+
		'	'+
		'	</div><!-- table -->'+
		//'	<div class="col-md-1"></div>'+
		'</div><!-- row -->'+

	'	</div>'+
	'	<div class="col-md-1">'+
	
	'	</div>'+
	'</div><!--row-->'+	

	'<div class="row" style="margin-top:12px;">'	+
	'	<input type="hidden" id="tipoForn___'+index+'">'+
	'	<div class="col-md-1"></div>'+
	'	<div class="col-md-7">'+
	'		<div class="alert alert-info" role="alert" id="aviso___'+index+'" style="display:none;"><h5>Para fornecedores do tipo "Pessoa Física" é acrescido 20% ao valor total da cotação. </h5></div>'+
	'	</div>'+
	'	<div class="col-md-3">'+
	' 		<h4>Somatório</h4>  ' +
	' 		<input type="text" 	id="somatorio___'+index+'" class="form-control valTotCot" readonly>	  ' +		
	'	</div>'+
	'	<div class="col-md-1"></div>'+
	'</div><!--row-->'+	

	'<div class="row" style="margin-top:12px;" id="totalCot___'+index+'">  ' +
	'	<div class="col-md-1"></div>'+
	' 	<div class="col-md-5 col-sm-12 form-group" id="anexosCot">  ' +
	' 		<h4>Anexar Cotação</h4>  ' +
	' 		<i id="anexarPropCot___'+index+'" class="anexarPropCot fluigicon fluigicon-paperclip icon-md btn btn-warning"></i>	  ' +	
	' 	</div>		  ' +
	' 	<div class="col-md-2 col-sm-12 form-group" id="dtEntCot">  ' +
	' 		<h4>Entrega Prevista</h4>  ' +
	' 		<div class="input-group date calendar entregaPrev"  id="EntPrevisCot___'+index+'">  ' +
	' 			<input type="text" class="form-control pegadata " name="EntPrevisCot___'+index+'"   mask="00/00/0000" readonly>  ' +
	' 			<span class="input-group-addon fs-cursor-pointer" style="background-color:#45b6da;">  ' +
	' 				<span class="fluigicon fluigicon-calendar icon-sm clickDataEntCot" style="color:white;"></span>  ' +
	' 			</span>  ' +
	' 		  ' +
	' 		</div><!-- input-group date calendar -->	  ' +		
	' 	</div>	<!--col-md-2-->	  ' +
	' 	<div class="col-md-3 col-sm-12 form-group" >  ' +
	' 		<h4>Valor Total</h4>  ' +
	' 		<input type="text" 	id="valTotCot___'+index+'" class="form-control valTotCot" readonly>	  ' +		
	' 	</div>	<!--col-md-3-->	  ' +
	'	<div class="col-md-1"></div>'+
	' </div> <!--row--> ' +
	' <div class="row" id="dvObsCot___'+index+'">  ' +
	'	<div class="col-md-1"></div>'+
	' 	<div class="col-md-10 col-sm-12 form-group">  ' +
	' 		<h4>Observações</h4>  ' +
	' 		<textarea id="obscotacoes___'+index+'"  class="form-control obscotacoes"></textarea>  ' +
	' 	</div>	<!--col-md-10-->		  ' +
	'	<div class="col-md-1"></div>'+
	' </div> <!--row-->  '+
	'<div class="row showAnexos" id="showAnexos___'+index+'" style="display:none;">'+
	'	<div class="row">'+
	'		<div class="col-md-1"></div>'+
	'		<div class="col-md-10">'+
	'			<h3>Proposta Anexada</h3>'+
	'		</div>'+
	'		<div class="col-md-1"></div>'+
	'	</div><!--row-->'+
	'</div><!--row-->'+
	//Certidões ---------------
	'<div id="certCotacao___'+index+'">  ' +
	'	<div class="row" >  ' +
	' 		<div class="row" >  ' +
	'			<div class="col-md-1"></div>'+
	' 			<div class="col-md-10 col-sm-12">  ' +
	' 				<h3 style="color:#2E66B7;"><i class="fluigicon fluigicon-file-approval icon-md"></i>  Certidões</h3>  ' +
	'				<hr>'+	
	' 			</div>  ' +
	'			<div class="col-md-1"></div>'+
	'		</div> <!--row--> ' +
	' </div> <!--row--> ' +
	//' </div>  ' +
	' <div class="row">  ' +
	'	<div class="col-md-1"></div>'+
	' 	<div class="col-md-5 col-sm-12 certidaoCnd form-group" id="certidaoCnd___'+index+'">  ' +
	//' 		<h4> <i class="fluigicon fluigicon-question-sign icon-md warning"></i> Nome certidão</h4>  ' +
	' 	</div>	  ' +
	' 	<div class="col-md-5 col-sm-12 certidaoFgts form-group" id="certidaoFgts___'+index+'">  ' +
	//' 		<h4> <i class="fluigicon fluigicon-question-sign icon-md warning"></i> Nome certidão</h4>  ' +
	' 	</div>	  ' +
	
	'	<div class="col-md-1"></div>'+
	' </div>	<!--row-->	  ' +
	'<div class="row" id="dvanexarCertidoes___'+index+'" style="display:none;">'+
	'	<div class="col-md-1"></div>'+
	'	<div class="col-md-10">'+
	'		<h4>Anexar Certidões para esse fornecedor</h4>'+
	' 		<i id="anexarCerts___'+index+'" class="anexarCerts fluigicon fluigicon-paperclip icon-md btn btn-warning"></i>	  ' +
	'	</div>'+
	'	<div class="col-md-1"></div>'+
	'</div>'+	
	'<div class="row showCerts" id="showCerts___'+index+'" style="display:none;">'+
	'	<div class="row">'+
	'		<div class="col-md-1"></div>'+
	'		<div class="col-md-10">'+
	'			<h3>Certidões Anexadas</h3>'+
	'		</div>'+
	'		<div class="col-md-1"></div>'+
	'	</div><!--row-->'+
	'</div><!--row-->'+
	' </div> <!--certCotacao___ -->  '+
	'<input type="hidden" id="cFolderId___'+index+'">'+ // id folder certidoes
	'<input type="hidden" id="pFolderId___'+index+'">' // id folder propostas
	//'</div> <!--.itemCotacao-->'
	// Certidões ------------ 
	)
	var myLoading = FLUIGC.loading(window);
	$("#anexarPropCot___"+index).click(function(){
		myLoading.show();
		createFoldersCots(index, $("#pastaAnexos").val());
		setTimeout(function(){createModalOfAttachments('proposta', index);},300)	
		setTimeout(function(){myLoading.hide()},1000)	
	})
	$("#anexarCerts___"+index).click(function(){
		myLoading.show();
		createFoldersCots(index, $("#pastaAnexos").val());
		setTimeout(function(){createModalOfAttachments('certidoes', index);},300)
		setTimeout(function(){myLoading.hide()},1000)		
	})
	fnAutoCompleteFornecedor(index);
	$(".delCotacao").click(function(){
		let _id = $(this).attr("id");
		let _pos = _id.split('___')[1];
		delCotacao(_id, _pos);
	})
	$(".editCotacao").click(function(){
		let _id = $(this).attr("id");
		let _pos = _id.split('___')[1];
		toast('Liberado.', 'Entrada de cotação '+ _pos + ' liberada para edição', 'warning');
		//$("#editCotacao___"+_pos).remove();
	})

	setTimeout(function(){
		reordenarPropostas();
	},400)
}
/** @function fnAutoCompleteFornecedor(indexer) - Realiza a consulta na base do RM por cnpj para retornar dados do fornecedor
 * @author {Jean Varlet}
 * @parama {int} - posicao
 */
function fnAutoCompleteFornecedor(indexer){//dsClienteRM2
	var autoCompleteForn = FLUIGC.autocomplete('#selCNPJForn___'+indexer, {
		highlight: true,
		minLength: 0,
		hint: true,
		searchTimeout: 100,
		type: 'tagAutocomplete',
		name: 'dsClienteRM2',
		tagClass: 'tag-warning',
		maxTags: 1,
		allowDuplicates: false,
		displayKey: 'CGCCFO',
		source: {
			url: '/api/public/ecm/dataset/search?datasetId=dsClienteRM2&searchField=CGCCFO&',
			limit: 10,
			offset: 0,
			limitKey: 'limit',
			patternKey: 'searchValue',
			root: 'content'
		},
		onMaxTags: function(item, tag) {
		},
		tagMaxWidth: 800
	}, function(err, data) {
		// something with err or data.
		if(err) {
			
		} // if
	}); // var lookup
	autoCompleteForn.on('fluig.autocomplete.itemAdded', function (result){
		$("#razaoForn___"+indexer).val(result.item.NOME);
		$("#fantasiaForn___"+indexer).val(result.item.NOMEFANTASIA);
		$("#codcfo___"+indexer).val(result.item.CODCFO);
		if(result.item.EMAIL == null || result.item.EMAIL == 'null' || result.item.EMAIL == ''){
			$("#emailForn___"+indexer).val('Email Não cadastrado');	
		}else{
			$("#emailForn___"+indexer).val(result.item.EMAIL);
		}
		$("#emailForn___"+indexer).prop("readonly", false);	
		$("#emailForn___"+indexer).click(function(){
			$(this).val('');
		});
		$("#emailForn___"+indexer).blur(function(){
			if($(this).val() == ''){
				$(this).val('Email Não Cadastrado');	
			}
		});
		setTimeout(function(){parseItensCot(indexer);},300);
		if(result.item.CGCCFO.length == 18){
			showLoading('#entradaCot___'+indexer, 'show', 'Checando certidões para esse fornecedor...');
			setTimeout(function(){consultaApiGescon(result.item.CGCCFO.toString().replaceAll('.','').replace('/','').replace('-',''), indexer);},500)
			$(`#tipoForn___${indexer}`).val('juridica')
		}else{
			setTimeout(function(){$("#certCotacao___"+indexer).hide();},500);
			$(`#aviso___${indexer}`).show();
			$(`#tipoForn___${indexer}`).val('fisica')
		}
		
		
	}).on('fluig.autocomplete.itemRemoved', function(result){
		toast('OK!', 'Removido', 'success');
		if($(`#certidaoCnd___${indexer}`).children().length){
			$(`#certidaoCnd___${indexer}`).children().remove();
		}
		if($(`#certidaoFgts___${indexer}`).children().length){
			$(`#certidaoFgts___${indexer}`).children().remove();
		}
		$(`tr`, $(`#itensCompCot___${indexer}`)).remove();
	})
	
}

/** 
 * @function fnfinalizarCotacao() - Finaliza a inserção de cotações na etapa de compras - 5 
 * @author {Jean Varlet}
 */
function fnFinalizarCotacao(){
	var myLoading = FLUIGC.loading(window);
	myLoading.show();
	if(fnBlockCotacoes('finalizar')){
		if(saveCotacoes()){
			setTimeout(function(){
				parseCotacoesMapa(5);
				
				$("#divBtnEnviar").fadeIn();
				setTimeout(function(){
					navMapasCompras(5);
					myLoading.hide();
				},500)
				$("#inputCotacoes").val('sim');
			},1000)
		}
	}else{
		myLoading.hide();
		toast('Erro!', 'Ocorreu um erro ao finalizar a inserção das cotações.', 'danger');
		$("#addCotacao").prop("disabled", false);
	}
}
/**
 * @function fnBlockCotacoes() - responsável por bloquear/liberar os itens de cotações 
 * @param {String} - acao adicionar/finalizar 
 * @returns 
 */
function fnBlockCotacoes(acao){
	if(acao == 'adicionar'){
		$("#dvCotacoesFilhos").children().each(function(){//Percorrer campos e bloquear - considerar autocompletes e switchs
		})
	}else if(acao == 'finalizar'){
		$("#addCotacao").prop("disabled", true);
		
	}
	return true;
}
/**
 * @function createFoldersCots() - Criar pastas para receber os documentos da etapa de input de cotações do processo.  A primiera pasta será nomeadca com o CODCFO do fornecedor e as seguintes -> certidoes e proposta
 * @author {Jean Varlet}
 * @param {Int} indexer
 */
createFoldersCots = (indexer, pastaCentral) => {
    let codcfo = $(`#codcfo___${indexer}`).val();
    let checarPasta = ajaxApi('listarDocumentos', pastaCentral).content.filter(function(folder){
			if(folder.type == 1 && folder.description == codcfo){
				return folder;
			}
    });
	if(!checarPasta.length  ){
		ajaxApi('criarPasta', createFolderJson(pastaCentral, codcfo));
		var pastaCriada = ajaxApi('listarDocumentos', pastaCentral).content.filter(function(folder){
			if(folder.type == 1 && folder.description == codcfo){
				return folder;
			}
		});
        if(pastaCriada.length){
            var _pastaId = pastaCriada[0].id;
            ajaxApi('criarPasta', createFolderJson(_pastaId, 'Certidoes'));
            ajaxApi('criarPasta', createFolderJson(_pastaId, 'Proposta'));
            var _certidoes = ajaxApi('listarDocumentos', _pastaId).content.filter(function(folder){
                if(folder.type == 1 && folder.description == 'Certidoes'){
                    return folder;
                }
		    });
            var _proposta = ajaxApi('listarDocumentos', _pastaId).content.filter(function(folder){
                if(folder.type == 1 && folder.description == 'Proposta'){
                    return folder;
                }
		    });
            if(_certidoes.length && _proposta.length){
				$(`#pFolderId___${indexer}`).val(_proposta[0].id);
				$(`#cFolderId___${indexer}`).val(_certidoes[0].id);
                console.log(`Certidoes -> ${_certidoes[0].id} -- Proposta -> ${_proposta[0].id} --- Pasta Fornecedor -> ${pastaCriada[0].id}`)
            }
        }
	}else{
        //toast('Erro', ' A pasta já existe', 'danger');
    }
}


