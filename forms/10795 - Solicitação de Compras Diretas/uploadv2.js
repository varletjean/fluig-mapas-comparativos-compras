/**
 * @function createFolderStructure() - cria a estrutura de diretórios que ficarão armazenadas os anexos da solicitação
 * @param {Int} rootFolder 
 */
function createFolderStructure(rootFolder){
	var idUserFolder;
	if($("#idSolicitacao").val() == "" ){
		const solicitacaoNum = `Solicitação ${document.getElementById('codigoSolicitacao').value}`;
		const matriculaColab = `Matrícula ${document.getElementById('matriculaSolicitante').value}`;
		let response = ajaxApi('listarDocumentos', rootFolder);
		var myfolder = response.content.filter(function(folder){
			if(folder.type == 1 && folder.description == "Anexos de Solicitações"){
				return folder;
	        }
		});
		if(!myfolder.length){//se a pasta de anexos não existe, consequentemente as filhas também não
			var anexosSolicitacao = ajaxApi("criarPasta", createFolderJson(rootFolder, "Anexos de Solicitações"));
			var pastaSolicitacao = ajaxApi('criarPasta', createFolderJson(anexosSolicitacao.content.documentId, solicitacaoNum));
			var anexosUser = ajaxApi('criarPasta', createFolderJson(pastaSolicitacao.content.documentId, matriculaColab));
			idUserFolder = anexosUser.content.documentId;	
		}else{// Caso a pasta exista, captura seu id em pastaSolicitacao
			var pastaSolicitacao = ajaxApi('listarDocumentos', myfolder[0].id).content.filter(function(folder){
				if(folder.type == 1 && folder.description == solicitacaoNum){
					return folder;
				}
			});
			if(!pastaSolicitacao.length){
				var solicitacao = ajaxApi('criarPasta',createFolderJson(myfolder[0].id, solicitacaoNum));
				var matColab = ajaxApi('criarPasta', createFolderJson(solicitacao.content.documentId, matriculaColab));
				idUserFolder = matColab.content.documentId;	
			}else{
				var pastaUsuario = ajaxApi('listarDocumentos', pastaSolicitacao[0].id).content.filter(function(folder){
					if(folder.type == 1 && folder.description == matriculaColab){
						return folder;
					}
				});
				if(!pastaUsuario.length){
					ajaxApi('criarPasta', createFolderJson(pastaSolicitacao[0].id, matriculaColab));
				}else{//se a pasta já existe, é necessário guardar seu id para uso posterior
					idUserFolder = pastaUsuario[0].id
				}
			}
		}
		$("#pastaAnexos").val(idUserFolder);//guardamos o id da pasta do usuário para usos posteriores
	}else{
		setTimeout(function(){
			const solicitacaoNum = `Solicitação ${document.getElementById('codigoSolicitacao').value}`;
			const matriculaColab = `Matrícula ${document.getElementById('matriculaSolicitante').value}`;
			let response = ajaxApi('listarDocumentos', rootFolder);
			var myfolder = response.content.filter(function(folder){
				if(folder.type == 1 && folder.description == "Anexos de Solicitações"){
					return folder;
		        }
			});
			if(!myfolder.length){//se a pasta de anexos não existe, consequentemente as filhas também não
				var anexosSolicitacao = ajaxApi("criarPasta", createFolderJson(rootFolder, "Anexos de Solicitações"));
				var pastaSolicitacao = ajaxApi('criarPasta', createFolderJson(anexosSolicitacao.content.documentId, solicitacaoNum));
				var anexosUser = ajaxApi('criarPasta', createFolderJson(pastaSolicitacao.content.documentId, matriculaColab));
				idUserFolder = anexosUser.content.documentId;	
			}else{
				var pastaSolicitacao = ajaxApi('listarDocumentos', myfolder[0].id).content.filter(function(folder){
					if(folder.type == 1 && folder.description == solicitacaoNum){
						return folder;
					}
				});
				if(!pastaSolicitacao.length){
					var solicitacao = ajaxApi('criarPasta',createFolderJson(myfolder[0].id, solicitacaoNum));
					var matColab = ajaxApi('criarPasta', createFolderJson(solicitacao.content.documentId, matriculaColab));
					idUserFolder = matColab.content.documentId	
				}else{
					var pastaUsuario = ajaxApi('listarDocumentos', pastaSolicitacao[0].id).content.filter(function(folder){
						if(folder.type == 1 && folder.description == matriculaColab){
							return folder;
						}
					});
					if(!pastaUsuario.length){
						ajaxApi('criarPasta', createFolderJson(pastaSolicitacao[0].id, matriculaColab));
					}else{//se a pasta já existe, é necessário guardar seu id para uso posterior
						idUserFolder = pastaUsuario[0].id
					}
				}
			}
			$("#pastaAnexos").val(idUserFolder);//guardamos o id da pasta do usuário para usos posteriores
			
		},2000)
	}
	
	
}
function ajaxApi(funcao, dadosJson) {	
    let restApiEcm = 'api/public/ecm/document';
    let url;
    let msgSucesso;
    let assincrono = false;
    let resultado = null;
    var metodo ='POST';      
    switch (funcao) {
          case 'criarArquivo':
               url = `/${restApiEcm}/createDocument`;
               msgSucesso = 'Documento inserido com sucesso!';
               break;
          case 'criarPasta':
               url = `/api/public/2.0/folderdocuments/create`;
               msgSucesso = 'Pasta criada com sucesso!';
               break;
          case 'listarDocumentos':
               url =  `/${restApiEcm}/listDocument/${dadosJson}`;
               metodo = 'GET';
               msgSucesso = 'Listagem realizada com sucesso!';
               break;
          case 'remover':
               url = `/${restApiEcm}/remove`;
               msgSucesso = 'Remoção realizada com sucesso!';
               break;
          case 'alterar':
               url = `/${restApiEcm}/updateDocumentFolder`;
               msgSucesso = 'Documento alterado com sucesso!';
               break;
          case 'enviarAnexo':
        	  url = `/${restApiEcm}/`
        	  break
          default:
               toast('Erro!', 'Função não encontrada.',  'danger', 4000);
               console.log('Função não encontrada.');
               return null;
    }
    console.log(metodo)
    $.ajax({
          async: assincrono,
          url: url,
          type: metodo,
          data: dadosJson,
          contentType: 'application/json',
          success: function (dados) {
               console.log(`Requisição para URL: ${url}  executada com sucesso!`);
               resultado = dados;
          },
          error: function (objErro, status, msg) {
               console.log(`Erro: ${msg}`);
               resultado = objErro;
          }
    });
    return resultado;
  }

/**cria a estrutura primária necessária para criação de uma pasta através da api
 * 
 * @param parentFolderId {int} [obrigatorio]
 * @param documentDescription {string} [obrigatorio]
 * 
*/
function createFolderJson(parentFolderId, documentDescription, expires=false, publisherId="fluigdev", inheritSecurity=true){
	return JSON.stringify({
		"parentFolderId": parentFolderId,
		"documentDescription": documentDescription,
		"expires": expires,
		"publisherId": publisherId,
		"inheritSecurity": inheritSecurity
	});
}
//recebe uma lista de arquivos e os põe na lista de anexos
function appendFilesInUi(fileList, listAtt){
	
	//atualiza o contador de arquivos
	$('span.badge').text(fileList.length) ;
	
	Array.from(fileList).forEach(function(file, i){
		
		var i = document.createElement("i");
		var classOfI = "flaticon flaticon-@ icon-md fs-md-margin-right"
		
		if(file.type.includes('image')){
			classOfI = classOfI.replace("@", "image");
		}else{
			classOfI = classOfI.replace("@", "file");
		}
		i.setAttribute("class", classOfI);

		var li = document.createElement("li");
		li.setAttribute("class","list-group-item d-flex justify-content-between");
		li.setAttribute("id",`image-item-${i}`);
		li.appendChild(i);
		li.appendChild(document.createTextNode(file.name));
		
		var btn = document.createElement("button");
		btn.setAttribute("class", "close");
		btn.setAttribute("title", `cancelar o envio de ${file.name}`);
		btn.setAttribute("type", "button");
		btn.setAttribute("aria-label", "Close");
		var spn = document.createElement("span");
		spn.setAttribute("aria-hidden","true");
		spn.innerText="x";
		btn.appendChild(spn);
		
		/*exclui o anexo da lista e atualiza o contador de arquivos*/
		btn.onclick = () =>{
			var liDeletedId = btn.parentNode.id;
			$(`#${liDeletedId}`).remove();
			
			/**
			 * FileLists não podem ser alteradas, portanto, salvamos os nomes dos arquivos
			 * que o usuário desistiu de enviar para filtrarmos na hora do envio dos anexos mais tarde.
			 * */
			anexosDeletados.push(file.name);
			
			badge = $('span.badge');
			console.log(badge[0].innerText , 'BADGE')
			$('span.badge').text((parseInt(badge[0].innerText) -1)) ;
			
		}

		
		li.appendChild(btn);
		listAtt.append(li);
	});
}
var anexosDeletados = [];
function createModalOfAttachments(atividade, posicao){
	var modal = 
		'<div id="modal-test">'+
			'<ul id="listaAnexos" class="list-group"></ul>'+
			'<input type="file" accept="image/*, .pdf, .doc" id="arquivoAnexado" name="arquivoAnexado" multiple="multiple"style="display:none;">'+
			'<div class="row fs-md-padding-left justify-content-center">'+
				'<button type="button" class="btn btn-primary" id="btnAnexos">'+
				  'Escolha os arquivos <span class="badge badge-light">0</span>'+
				'</button>'+
			'</div>'+
		'</div>'
		
	FLUIGC.modal({
	    title: 'Upload de arquivos',
	    content: modal,
	    id: 'fluig-modal',
	    actions: [{
	        'label': 'Enviar',
	        'bind': 'data-open-modal',
	    },{
	        'label': 'Fechar',
	        'autoClose': true,
	        'bind' :'data-close-modal'
	        
	    }]
	}, function(err, data) {
	    if(err) {
	    	throw err;
	    } else {

	    	$("#btnAnexos").on('click',function(){
	    		$("#arquivoAnexado").click();
	    	});
	    	
	    	/*Escuta a adição de imagens*/
	    	$("#arquivoAnexado").on("change", function(){
	    		$("#listaAnexos").html("");
	    		appendFilesInUi(this.files, $("#listaAnexos"));
	    	});
	    	
	    	/*Escuta o envio das imagens*/
	    	$("button[data-open-modal]").click(function(){
	    		var inputFiles = $("#arquivoAnexado")[0].files;
	    		if(inputFiles.length){
	    			sendAttachments(inputFiles, atividade, posicao);
	    		}
	    	});
	    	
	    	/*quando o modal é fechado o array de anexos excluidos é limpo*/
	    	$('button[data-close-modal').click(function(){
	    		anexosDeletados = []
	    		setTimeout(function(){
	    			console.log('chmando fnLinkArquivos()-> avitidade -> '+atividade)
	    			fnLinkArquivos($("#pastaAnexos").val(), atividade, posicao);		
	    		},200);
	    	});
	    }
	});
}



/**
 * Remove caracteres especiais de um nome de arquivo.
 * @param {File}file
 * @returns {File} 
 */
function normalizeFile(file) {
    var name = file.name.normalize('NFC').replace(/[\u0300-\u036f]/g, "");
    var blob = file.slice(0, file.size, file.type); 
    return new File( [ blob ] , name , {type: file.type});
}



/*Função que percorre o array de imagens e envia cada uma individualmente para a função responsável pelo envio ao GED*/
function sendAttachments(fileList, modo, posicao) {
    Array.from(fileList).forEach(file => {
        if (!anexosDeletados.includes(file.name)) {
        	
        	var normalizedFile = normalizeFile(file);
            
        	uploadFileInGED(normalizedFile, modo, posicao);
        }
	});	
}
/**Função que envia os anexos do usuário para o GED
*
* @param file {File} obrigatório
*
*/
var arquivonome = 0;
async function uploadFileInGED(file, modo, posicao){
    
    
    console.log(`uploadFileInGED() modo -> ${modo} -- posicao -> ${posicao}`)
	let urlBase = parent.WCMAPI.serverURL;

	let idPasta = $("#pastaAnexos").val();
	if(modo == 'certidoes'){
		idPasta = $(`#cFolderId___${posicao}`).val();
	}
	if(modo == 'proposta'){
		idPasta = $(`#pFolderId___${posicao}`).val();
	}
	if(file != null){


		var myFile = new FormData();
        myFile.append('file', file);
        
        await fetch(urlBase+'/ecm/upload', {
			method: 'POST',
			body: myFile,
		})
		.then( 

			async (data) => {
				await data.json()
				.then( (data) => console.log("Arquivo enviado para upload ", data) )
			
			}
		)

        var data = JSON.stringify({
			"description": file.name,
			"parentId": parseInt(idPasta),
			"expirationDate": "9999-12-31",
			"inheritSecurity": true,
			"attachments": [{
				"fileName": file.name
			}],
        });

        $.ajax({
			method: 'POST',
			url: urlBase + '/api/public/ecm/document/createDocument',
			data: data,
			contentType: 'application/json',
			success: function (data) {
				$("li", $("#listaAnexos")).css('background-color', '#45CD64');
				$("li", $("#listaAnexos")).css('color', 'white');
					
                FLUIGC.toast({
                    title: 'Uplodad de Arquivo:',
                    message: '<br>Arquivo Enviado com Sucesso!',
                    type: 'success'
                });
                console.log(data);
			},
			error: function (jqXHR, textStatus, errorThrown) {
				FLUIGC.toast({
                    title: 'Uplodad de Arquivo:',
                    message: '<br>Não foi possível salvar o arquivo <strong>'+ JSON.parse(data).description +'</strong>',
                    type: 'danger'
                });
                console.log(jqXHR, textStatus, errorThrown);
			},
        });
	}
}



/*Update - 14/02/2020*/
function fechar (){

	parent.$(`.wcm-panel-header-bt-close`).click();
}

function abreDocumento(docId, docVersao = 1000, titulo = 'Visualizador de Documentos', maximizado = true) {
   console.log(`abreDocumento()-> docId-> ${docId}`);
  
	   console.log(`Teste -> ${parent.$(`.wcm-panel-header-bt-close`).length}`)
	   if(parent.$(`.wcm-panel-header-bt-close`).length){  
		  fechar()
	   }
 
   var parentOBJ;
   if (window.opener) {
	   parentOBJ = window.opener.parent;
   } else {
	   parentOBJ = parent;
   }
   var cfg = {
	   url: '/ecm_documentview/documentView.ftl',
	   maximized: maximizado,
	   title: titulo,
	   panel: '',
	   callBack: function () {
		   parentOBJ.ECM.documentView.getDocument(docId, docVersao);
	   },
	   customButtons: []
   };
   parentOBJ.ECM.documentView.panel = parentOBJ.WCMC.panel(cfg);
}
/**
 * @function retExtension() - retorna a extensão de arquivo lendo a url retornado por fnLinkArquivos()
 * @param {String} url 
 */
function retExtension(url){
    if(url !== undefined){
        var _final = url.length;
        return url.slice(parseInt(_final) -3, _final);
    }
}
/**
 * @function fnLinkArquivos() - responsável por buscar e exibir arquivos e imagens anexadas
 * @param {*} folderId 
 * @param {*} atividade 
 * @param {*} posicao 
 * @param {String} acao - deletar
 */
function fnLinkArquivos(folderId, atividade, posicao, acao){	
	const arrDocs = ['doc', 'docx', 'pdf', 'xls', 'xlsx', 'odt', 'ppt', 'pptx', 'txt'];
	const arrImgs = ['jpeg','jpg', 'bmp', 'gif', 'img','tif','png','PNG'];
	if(atividade == 'proposta'){
		folderId = $(`#pFolderId___${posicao}`).val();
	}
	if(atividade == 'certidoes'){
		folderId = $(`#cFolderId___${posicao}`).val();
	}
	$.ajax({
		url: parent.WCMAPI.serverURL+"/api/public/ecm/document/listDocumentWithChildren/"+parseInt(folderId) ,
		async : false,        
        dataType : 'application/json; charset=utf-8',
		type : "GET",
        dataType : 'JSON',        	
		success : function(data){
			if(data.content[0].children.length){
				if($("#galeria").children().length ){
            		$("#galeria").children().remove();
            	}
				if($("#documentos").children().length ){
            		$("#documentos").children().remove();
				}
				$("#dvShowAnexos").fadeIn();
				$("#anexado").val('sim');
				for(var p = 0; p < data.content[0].children.length; p++){
                    if(data.content[0].children[p]["removed"] == false){
                        var numero = p + 1;
                        var fileKind = data.content[0].children[p]["fileURL"];
						console.log(fileKind);
						if(arrImgs.includes(retExtension(data.content[0].children[p]["fileURL"]))){
							if(atividade === 'proposta'){
								$(`#showAnexos___${posicao}`).fadeIn();
								$(`#showAnexos___${posicao}`).children().remove();
								$(`#showAnexos___${posicao}`).append(
								`<div class="col-xs-12 col-md-2 col-sm-6">
									<a id="${data.content[0].children[p]["id"]}"  class="thumbnail" >
										<img src="${data.content[0].children[p]["fileURL"]}" alt="..." style=" height:30%">
									</a>
								<i id="trash_${data.content[0].children[p]["id"]}" class="fluigicon delete fluigicon-trash icon-md" style="color:red;"></i>
								</div>`);
							}else if(atividade === 'certidoes'){
								$(`#showCerts___${posicao}`).fadeIn();
								$(`#showCerts___${posicao}`).children().remove();
								$(`#showCerts___${posicao}`).append(
									`
									<div class="row">
										<div class="col-xs-12 col-md-2 col-sm-6">
											<a id="${data.content[0].children[p]["id"]}"  class="thumbnail" >
												<img src="${data.content[0].children[p]["fileURL"]}" alt="..." style=" height:30%">
											</a> 
											<i id="trash_${data.content[0].children[p]["id"]}" class="fluigicon delete fluigicon-trash icon-md" style="color:red;"></i>
										</div> 
									</div>`
								);		

							}else{
								$('#galeria').append( ''+
												'<div class="row"><div class="col-xs-12 col-md-2 col-sm-6">'+ 
												'	<a id="'+data.content[0].children[p]["id"]+'"  class="thumbnail" >' +
												'		<img src="'+data.content[0].children[p]["fileURL"]+'" alt="..." style=" height:30%">'+
												'	</a>' +
												'	<i id="trash_'+data.content[0].children[p]["id"]+'" class="fluigicon delete fluigicon-trash icon-md" style="color:red;"></i>'+
												'</div></div> ');
								$("#galeria").fadeIn();

							}
						}
						if(arrDocs.includes(retExtension(data.content[0].children[p]["fileURL"]))){
							if(atividade === 'proposta'){
								$(`#showAnexos___${posicao}`).fadeIn();
								if(acao == 'deletar'){
									$(`#showAnexos___${posicao}`).children().remove();
								}
								$(`#showAnexos___${posicao}`).append(
									`<div class="row" id="prop_${data.content[0].children[p]["id"]}">
											<div class="col-md-1"></div>
											<div class="col-md-5 col-sm-9 form-group">
												<label style="margin-left:33px"><i class="fluigicon fluigicon-download icon-sm docs"></i>&nbsp;  <a name="visualizarArquivo" id="${data.content[0].children[p]["id"]}" class="docs" target="_blank" >&nbsp; ${data.content[0].children[p]["description"]}</a></label></div>
												<div class="col-md-2 col-sm-3 form-group">
												<label><a name="deletar" id="delete_${data.content[0].children[p]["id"]}" class="delete"> <i  id="trash_${data.content[0].children[p]["id"]}" class="fluigicon delete fluigicon-trash icon-md" style="color:red;"></i> </a></label>
											</div>
										</div><!--row-->
									`
								);

							}else if(atividade === 'certidoes'){
								$(`#showCerts___${posicao}`).fadeIn();
								if(acao == 'deletar'){
									$(`#showCerts___${posicao}`).children().remove();
								}
								
								$(`#showCerts___${posicao}`).append(
									`
									<div class="row" id="cert_${data.content[0].children[p]["id"]}" style="margin-top:15px; ">
										<div class="col-md-1"></div>
										<div class="col-md-5 col-sm-9 form-group">
											<label style="margin-left:33px"><i class="fluigicon fluigicon-download icon-sm docs"></i>&nbsp;  <a name="visualizarArquivo" id="${data.content[0].children[p]["id"]}" class="docs" target="_blank" >&nbsp;${data.content[0].children[p]["description"]}</a></label></div>
											<div class="col-md-2 col-sm-3 form-group">
											<label><a name="deletar" id="delete_${data.content[0].children[p]["id"]}" class="delete"> <i  id="trash_${data.content[0].children[p]["id"]}" class="fluigicon delete fluigicon-trash icon-md" style="color:red;"></i> </a></label>
										</div>
									</div><!--row-->`
								);
							}else{
								$("#documentos").append(
									'	<div class="row">'+
									'		<div class="col-md-5 col-sm-9 form-group">'+
									'			<label style="margin-left:33px"><i class="fluigicon fluigicon-download icon-sm docs"></i>&nbsp;  <a name="visualizarArquivo" id="'+data.content[0].children[p]["id"]+'" class="docs" target="_blank" >&nbsp;'+ numero +' - '+data.content[0].children[p]["description"]+'</a></label></div>'+
									'			<div class="col-md-2 col-sm-3 form-group">'+
									'			<label><a name="deletar" id="delete_'+data.content[0].children[p]["id"]+'" class="delete"> <i  id="trash_'+data.content[0].children[p]["id"]+'" class="fluigicon delete fluigicon-trash icon-md" style="color:red;"></i> </a></label>'+
									'	</div></div><!--row-->');
								$("#documentos").fadeIn();

							}	
						}
                    }                   
				}
				$(".docs").click(function(){
					abreDocumento($(this).attr("id") )
					return; // teste Jean Varlet 23/03/2021
				});
				$(".delete").click(function(){
					var _ident = $(this);
					removerArquivoPasta($(this).attr("id").split('_')[1] );
					if(_ident.parent().parent().parent().parent().attr("id").split('_')[0] == 'cert'){
						_ident.parent().parent().parent().parent().remove();		
					}else if(_ident.parent().parent().parent().parent().attr("id").split('_')[0] == 'prop'){
						_ident.parent().parent().parent().parent().remove();	
					}else{
						fnLinkArquivos($("#pastaAnexos").val(), atividade);		
					}
				
				});
				$(".delete, .docs").hover(function() {
				    $(this).attr("style", "cursor:pointer" );
				  }, function() {
				    $(this).attr("style", "cursor:default" );
				  }
				);
				$(".thumbnail").click(function(){					
				    abreDocumento($(this).attr("id") )
				});
				
				$(".thumbnail").hover(function() {
					let id = $(this).attr("id");
				    $(this).attr("style", "cursor:pointer" );				    
				    $("#"+id).css('width', '135px');
				  }, function() {
				    $(this).attr("style", "cursor:default" );
				    let id = $(this).attr("id");
				    $("#"+id).css('width', '130px');
				  }
				);
			}else{
				if($(".row", $("#documentos")).length){
					$(".row", $("#documentos")).remove();
				}
				if($("a", $("#galeria")).length){
					$("a", $("#galeria")).parent().remove();
				}
			}	
			
			console.log(ATIVIDADE_ATUAL);
			if(ATIVIDADE_ATUAL == 40){
				setTimeout(function(){$(".delete").remove();},2000);
			}
		}, error: function(e){
            console.log('error-> ')
            console.log(e.responseText.values)
        }
	});	
}
/**
 * Função para remover arquivo ou pasta de acordo com o id informado.
 * 
 * @param {string} idArquivo Id do arquivo no fluig que deve ser removido.
 * 
 * @returns O retorno do método ajax de remoção de arquivo ou pasta.
 */
function removerArquivoPasta(idArquivo) {
	let dado = JSON.stringify({
		'id': idArquivo
	});
	return ajaxApi('remover', dado);
}
