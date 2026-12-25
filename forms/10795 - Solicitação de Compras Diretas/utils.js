/*Arquivo Utils.js --- Jean Varlet 23/03/2020 ---*/
var red, blue, purple, cyan, green, yellow, reset;
red   = '\u001b[31m';
blue  = '\u001b[34m';
purple = '\u001b[35m';
cyan = '\u001b[36m';
green = '\u001b[32m';
yellow = '\u001b[33m';
reset = '\u001b[0m';
/**
 * @function hideEnviarBtn() - Esconde o  Botão Enviar 
 * @param {Boolean} -  isMobile  
 */
function hideEnviarBtn(mode){
	console.log('hideEnviarBtn(mode)->'+mode);
	if(mode){		
		return null;
	}else{
		parent.$(`#textActivity`).hide();
		parent.$(`#breadcrumb`).hide();
		if($("button:contains('Enviar')").length ){
			$("button:contains('Enviar')").hide();
			$("a[class='topBtn btn btn-primary']").hide();
			$("button[data-toggle='dropdown']").hide();
		}
		if(parent.$("button:contains('Enviar')").length){
			parent.$("button:contains('Enviar')").hide();
			parent.$("a[class='topBtn btn btn-primary']").hide();
			parent.$("button[data-toggle='dropdown']").hide();
		}		
		return true;
	}
}
/** 
 * @function enviarAction(atividade) -> Atualização 11/10/2020 - Adicionado parametro "atividade" para chamada de validateAll().
 * @author {Jean Varlet}
 * @param {int} -> atividade
 */
function enviarAction(atividade){
	$("#enviarbtn").prop("disabled", true); // Desabilita button para evitar chamada dupla
	if(validateAll(atividade)){
		parent.document.getElementById("workflowActions").querySelector("button").click();	
	}else{
		$("#enviarbtn").prop("disabled", false);
	}
	setTimeout(function(){//Caso não passe nas regras do validate forms do fluig->
		$("#enviarbtn").prop("disabled", false);
	},2000)
}

/**
 * @function transformMenuBar() - responsável por tratar o menu personalizado do SEBRAE PE
 * @param {Boolean} mode 
 */
function transformMenuBar(mode){
    let retorno = 'margin-top:-103px';
    if(isMobile){
        return null;
    }else{
        $("form").attr("style", retorno);  
    }
}
function hideProcessMenuBar(){
	parent.$("#workflowview-header").fadeOut();
	parent.$("#breadcrumb").parent().fadeOut()
}
function showProcessMenuBar(){
	parent.$("#workflowview-header").fadeIn();
	parent.$("#breadcrumb").parent().fadeIn();
	
}
/**
 * @function disableDivItens() - desabilita os itens dentro de uma div ou várias divs
 * @param {String} divId 
 * @returns 
 */
 function disableDivItens(...divId){
	divId.forEach((divs, pos) =>{
		$(`#${divs}`).find(" button").prop("disabled", true);
		$(`#${divs}`).find("input:visible, select, radio, textarea").attr("style", "pointer-events:none; touch-action:none; tabindex:-1;  background: #eee;")
	 });
	
 }
 /**
  * @function floatReais Função para verificar se a string é nula | vazia | indefinida 
  * @param {string} value string com 'R$' ser convertida. 
  * @return {number} number.
  */
  function floatReais(value){
 	if(value.split('.').length > 1){
         value = value.replace('.', '');
     }
 		return localeParseFloat(value.split("R$")[1].trim(), ",", ".");    
 }
/**
 * @function reais() - responsável por transformar valor numério em formato R$ 0,00
 * @param {String} value 
 */
function reais(value){
	if(value == ''){
		value = 0;
	}
	if(value.toString().indexOf(',') != -1){
		value = value.replace(',', '.');
	}
    return parseFloat(value).toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        style: 'currency',
        currency: 'BRL'
    });
}

/**
 * @function localeParseFloat() Função para substituir ',' por '.'
 * @param {String} value string a ser modificada.
 * @return {Number} number.
 */
function localeParseFloat(str) {
    let out = [];
    str.split(",").map(function(x) {
        x = x.replace(".", "");
        out.push(x);
    });
    return parseFloat(out.join("."));
}
/**
 * @function fnCustomDelete() - função padrão do Fluig para evento de pai x filho
 * @param {Object} oElement 
 */
function fnCustomDelete(oElement){
    fnWdkRemoveChild(oElement);
};
/**
 * @function fnCustomAdd() - função padrão do Fluig para evento de pai x filho
 * @param {String} field 
 */
function fnCustomAdd(field){
	wdkAddChild(field);
	if(field == 'itens'){
        $("#divBtnEnviar").fadeIn();//Exibe o botão enviar solicitação
		let posicao = $('.ordemProduto:last').attr("id").split('___')[1]; //atribui a posicao atual a variável posicao
		$(".ordemProduto:last").val(posicao); //salva a posicao do itenm atual em um campo hidden
		
		FLUIGC.switcher.init($("#custoAproxItem___"+posicao)); //inicia o switcher
		FLUIGC.switcher.setFalse($("#custoAproxItem___"+posicao));//defini como false
		FLUIGC.switcher.onChange("#custoAproxItem___"+posicao, function(event, state) {
		    if(state === true) {
				
				$(`#valCustoAproxItem___${posicao}`).prop("readonly", false);//habilita campo para receber valor
				$(`#estadoCustoAprox___${posicao}`).val('sim'); // identificador para informar no json q houve inf de valor
				
		    } else if (state !== true) {
		    	
				$("#valCustoAproxItem___"+posicao).prop("readonly", true);
				$("#valCustoAproxItem___"+posicao).val(reais(0));
				$("#valorNecessario___"+posicao).val(reais(0));
				$("#estadoCustoAprox___"+pos).val('nao');
		    	
		    }
		});
		
	}
	if(field == 'cotacoes'){
		$("#dvBtnChkCert").fadeIn();
	}
}
/**
 * @function mostrar() - exibe os itens passados por parametro (id)
 * @param {String} 'valor1', 'valor2'
 */
mostrar = (...id) => {
	if(id.length){
		id.forEach((valor)=>{
			$(`#${valor}`).fadeIn();
		})
	}
}
/**
 * @function ocultar() - exibe os itens passados por parametro (id)
 * @param {String} 'valor1', 'valor2'
 */
 ocultar = (...id) => {
	if(id.length){
		id.forEach((valor)=>{
			$(`#${valor}`).fadeOut();
		})
	}
}

/**
 * @function toast() Função genérica para gerar toast.
 * @param {String} titulo Titulo do toast.
 * @param {String} msg Mensagem para informação do toast.
 * @param {String} tipo Tipos: 'success', 'warning', 'info' e 'danger'.
 */
function toast(titulo, msg, tipo) {
    if($(".alert-"+tipo, $(".toaster")).length){
        $(".alert-"+tipo).remove();
    }
    FLUIGC.toast({ title: titulo, message: msg, type: tipo });
}
/**
 * @function isEmpty() - Avalia se valor é vazio (null, '' e undefined)
 * @param {*} value 
 * @returns {Boolean}
 */
function isEmpty(value) {
    if (value == null || value === '' || typeof value === 'undefined')
        return true;

    return false;
}
/** 
 * @function desabilitaZoom(...campos) - Desabilita campos do tipo Zoom
 * @author {Jean Varlet}
 * @param {string} - Names dos campos
 */
function desabilitaZoom(...campos) {
	campos.forEach(campo => {
		window[`${campo}`].disable(true);
	});
}
/** 
 * @function desabilitaSwitch(...campos) - Desabilita campos do tipo Switch
 * @author {Jean Varlet}
 * @param {string} - Id dos campos
 */
function desabilitaSwitch(...campos){
	campos.forEach(campo=>{
		FLUIGC.switcher.disable('#'+campo);
	})
}
/**
 * @function toRM() Adequa formato matrícula RM 
 * @param {String} matriculaFluig 
 * @returns {String}
 */
function toRM(matriculaFluig){
    let size = matriculaFluig.length;
    let lChars = size - 4;
    let mat = matriculaFluig.substr(lChars, 4);
    if(mat.length == 4){
        if(mat.substr(0,1) != "5"){
            return '0000'+mat;
        }
    }
}
/**
 * @function toFluig() Adequa formato matricula retornada pelo RM 
 * @param {String} 
 * @returns {String}
 */
function toFluig(matriculaRM){
    let size, lChars, mat;
    if(matriculaRM.length){
        size = matriculaRM.length;
        lChars = size - 4;
        mat = matriculaRM.substr(lChars, 4);
        return mat;
    }
} 
/**
 * @function toFluig2() Adequa formato matricula retornada pelo RM 
 * @param {String} 
 * @returns {String}
 */
function toFluig2(matriculaRM){
    let size, lChars, mat;
    if(matriculaRM.length){
        size = matriculaRM.length;
        lChars = size - 4;
        mat = matriculaRM.substr(lChars, 4);
        let cst1 = DatasetFactory.createConstraint('login', 'PE00'+mat, 'PE00'+mat, ConstraintType.MUST);
        let consulta = DatasetFactory.getDataset('colleague', null, [cst1], null);
        if(!jQuery.isEmptyObject(consulta)){
            return consulta.values[0]['colleaguePK.colleagueId'];
        }
    }else{
        console.log('Matrícula vazia!')
    }
} 
/** 
 *@function showLoading() - 19/08/2020 - Loading modificado 
* @author {Jean Varlet}
* @param {int} etapa -> if empty will load on body
* @param {varchar} acao -> show or hide
* @param {varchar} msg -> free text - optional
*/ 
function showLoading(etapa, acao, msg){
    let arrayAreaMov = ["body", "#dvProjsActs1", "#dvProjsActs2", "#dvGerUgal"];// div onde o loading será exibido
    if(msg == ''){
        msg = 'Carregando...';   
	}
	if(etapa == ''){
		etapa =  0;
	}
    var _loading = FLUIGC.loading(''+etapa, {
        textMessage:  ' '+msg, 
        title: null,
        css: {
            padding:        0,
            margin:         0,
            width:          '30%',
            top:            '40%',
            left:           '35%',
            textAlign:      'center',
            color:          '#000',
            border:         '3px solid #aaa',
            backgroundColor:'#fff',
            cursor:         'wait'
        },
        overlayCSS:  { 
            backgroundColor: '#fff', 
            opacity:         0.6, 
            cursor:          'wait'
        }, 
        cursorReset: 'default',
        baseZ: 1000,
        centerX: true,
        centerY: true,
        bindEvents: true,
        fadeIn:  200,
        fadeOut:  400,
        timeout: 0,
        showOverlay: false, 
        onBlock: null,
        onUnblock: null,
        ignoreIfBlocked: false
    });
    if(acao == 'show'){
        _loading.show();
    }else{
        _loading.hide();
    }
}
/** 21/09/2020 - Avalia se o valor do campo possui R$
 * @author {Jean Varlet}
 * @param {varchar} - value
 */
function isMoneyFormat(value){
    if(value.indexOf('R$') != -1){
        return true;
    }else{
        return false;
    }
}
/**
 * @function checkId() Checa se o Id gerado por gerarIdSolicitacao() já existe
 * @param {String} id 
 */
function checkId(id){
	let codSolicitacao = DatasetFactory.createConstraint('codigoSolicitacao', id, id, ConstraintType.MUST );
	let solicitacoes = DatasetFactory.getDataset('ds_compras_diretas_v1', null, [codSolicitacao], null);
	if( !jQuery.isEmptyObject(solicitacoes) ){
		if(solicitacoes.values.length > 0){
			return false;
		}else{
			return true;
		}
	}else{
		return true;
	}
}
/**
 * @function gerarIdSolicitacao() - Gera um id randomico para identificar a solicitação antes que seja iniciada
 * @param {String} field 
 */
function gerarIdSolicitacao(field){
	var idGerado =  Math.random().toString(36).slice(-10);
	if(checkId(idGerado)){
		$("#"+field).val(idGerado) ;
		return true;
	}else if(!checkId(idGerado)){
		console.log('gerarIdSolicitacao()-> false, gerando outro Id' );
		gerarIdSolicitacao();
	}   
}

function showParams(caller,properties, values){
    if(values.length){
       for(var i = 0; i < values.length; i++){
           console.log('Caller-> '+caller+' prop-> '+properties.split(',')[i]+' value-> '+values[i]);     
        }
    }
}


function validacgc(el, str){    		
	str = str.replace(/[^\d]+/g, '');
	if (str.length == 11) {
		validacpf(el, str)
	}  else	if (str.length == 14){
		validacnpj(el, str)
	} else if(str.length > 0 && str.length < 11) {
		FLUIGC.toast({
			title: 'CPF/CNPJ Inválido!',
			message: '<br>Favor digitar CPF/CNPJ válido',
			type: 'danger'
		});
	}
}
function validacnpj(el, cnpj) {
	cnpj = cnpj.replace(/[^\d]+/g, '');
	if (cnpj == '') {
		FLUIGC.toast({
			title: 'CPF/CNPJ Inválido!',
			message: '<br>Favor digitar CPF/CNPJ válido',
			type: 'danger'
		})
		return false
	}
	if (cnpj.length != 14){    		
		FLUIGC.toast({
			title: 'CPF/CNPJ Inválido!',
			message: '<br>Favor digitar CPF/CNPJ válido',
			type: 'danger'
		});
		return false
	}
	// Elimina CNPJs invalidos conhecidos
	if (cnpj == "00000000000000" ||
		cnpj == "11111111111111" ||
		cnpj == "22222222222222" ||
		cnpj == "33333333333333" ||
		cnpj == "44444444444444" ||
		cnpj == "55555555555555" ||
		cnpj == "66666666666666" ||
		cnpj == "77777777777777" ||
		cnpj == "88888888888888" ||
		cnpj == "99999999999999")
	{
		FLUIGC.toast({
			title: 'CPF/CNPJ Inválido!',
			message: '<br>Favor digitar CPF/CNPJ válido',
			type: 'danger'
		})
		return false
	}

	// Valida DVs
	tamanho = cnpj.length - 2
	numeros = cnpj.substring(0, tamanho);
	digitos = cnpj.substring(tamanho);
	soma = 0;
	pos = tamanho - 7;
	for (i = tamanho; i >= 1; i--) {
		soma += numeros.charAt(tamanho - i) * pos--;
		if (pos < 2)
			pos = 9;
	}
	resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
	if (resultado != digitos.charAt(0))
	{
		FLUIGC.toast({
			title: 'CPF/CNPJ Inválido!',
			message: '<br>Favor digitar CPF/CNPJ válido',
			type: 'danger'
		})
		return false
	}

	tamanho = tamanho + 1;
	numeros = cnpj.substring(0, tamanho);
	soma = 0;
	pos = tamanho - 7;
	for (i = tamanho; i >= 1; i--) {
		soma += numeros.charAt(tamanho - i) * pos--;
		if (pos < 2)
			pos = 9;
	}
	resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
	if (resultado != digitos.charAt(1))
	{
		FLUIGC.toast({
			title: 'CPF/CNPJ Inválido!',
			message: '<br>Favor digitar CPF/CNPJ válido',
			type: 'danger'
		})
		return false
	}

	cnpj = cnpj.replace(/(\d{2})(\d)/, "$1.$2"); 
	cnpj = cnpj.replace(/(\d{3})(\d)/, "$1.$2"); 
	cnpj = cnpj.replace(/(\d{3})(\d)/, "$1/$2"); 
	cnpj = cnpj.replace(/(\d{3})(\d{1,2})$/, "$1-$2"); 
	$('#' + el).val(cnpj);    		
	return true;
}
/**Exibe os dados do cabeçalho da solicitação
@param {none} --
 */
function cabecalhoSolicitacao(atividade){
	if(atividade == 0 || atividade == 4 ){
		$("#dataSolicitacao").val(moment().format("DD/MM/YYYY"));
		$("#nomeSolicitante").val(parent.WCMAPI.getUser());
		$("#matriculaSolicitante").val(parent.WCMAPI.getUserCode());
	}
	$("#headerDtSolicitacao").html('<i >'+ moment().format("DD/MM/YYYY")+'</i>');
	$("#nomeColabEtapa").html(nomeExibicaoColab());
	if($("#codigoSolicitacao").val() == ''){
		$("#headerCodSolicitacao").html('O código será preenchido posteriormente');
	}else{
		$("#headerCodSolicitacao").html($("#codigoSolicitacao").val());
	}
}

/** Corrige os ids dos itens de rateio na tabela de exibição do item
 * de compra.
 * @author {David}
 */
function correctIds(atividade){
	if(atividade > 4){
		let ds = Array.from(document.querySelectorAll("#dvTableRateios"));
		let addRateio = Array.from(document.querySelectorAll("#addProjAcao"));
		ds = ds.slice(1, ds.length);
		addRateio = addRateio.slice(1, addRateio.length);
		for(let i = 1; i<=ds.length; i++){
			const actual = ds[i - 1].querySelectorAll("[id]");
			actual.forEach(el => {
				el.id = `${el.id}___${i}`;
				el.name = `${el.name}___${i}`;
			});
			addRateio[i - 1].id = `${addRateio[i - 1].id}___${i}`;
			addRateio[i - 1].name = `${addRateio[i - 1].name}___${i}`;
		}
	}

}
/**
 * @function adjustIds2() - ajusta os IDS do pai x filho na etapa 12 do processo -- 
 * 
 */
function adjustIds2(){
    let itens = $('.dvTableRateios:visible');
    if(itens.length){
        for(var i = 0; i < itens.length; i++){
            var _pos = i + 1; 
            $('.dvTableRateios:visible')[i].id = `dvTableRateios___${_pos}`;
            $('.bodyRateiostbl:visible')[i].id = `bodyRateiostbl___${_pos}`;
            $('.dvSelNatureza:visible')[i].id = `dv${_pos}`;
               
        }  
    }
}

/**Auxiliar de showEtapaForm() - Exibe div
* @param {string} - id
* @returns {boolean}
 */
function showDiv(...id){
    if(id.length){
        for(var i = 0; i < id.length; i++){
            $("#"+id[i]).fadeIn();
        }
    }
	
}
/**Auxiliar de showEtapaForm() - Exibe div
* @param {string} - id
* @returns {boolean}
 */
function hideDiv(...id){
    if(id.length){
        for(var i = 0; i < id.length; i++){
            $("#"+id[i]).fadeOut();
        }
    }
	
}
/** Mostra o header personalizado correto
* @param {boolean} - isMobile
 */
function showHeader(isMobile){
	let div;
	if(isMobile){
		div = 'headerMobile';
	}else{
		div = 'headerDesktop';
	}
	showDiv(div);
}
/** @function callCreateId -> Chamada para gerarIdSolicitacao() via Promise
 * @author {Jean Varlet}
 */
function callCreateId(){
    return new Promise((resolve, reject) =>{
        resolve(gerarIdSolicitacao('codigoSolicitacao'));
        reject('Erro ao executar gerar codigoSolicitacao()')
    });
}
/** Preenche o número da solicitação no cabeçalho padrão do SEBRAE PE
 * @param {int} -> etapa do processo
 * @author{Jean Varlet}
 */
function showNrSolicitacao(etapa){
	if(etapa > 4){
		if($("#nrSolicitacao").val() != ''){
			$("#spcodSolicitacao").text($("#nrSolicitacao").val());
		}else{
			console.log('showNrSolicitacao()-> Não retornou nrSolicitacao')
		}
	}
}
function invertData(data){
	return data.split('/').reverse().join('-');
}


/* Ordenar itens por comparação decrescente
[0, 20, 3, 4].sort(function compare(a, b) {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
})
*/

/**
 * @function createDivs() = responsável por criar divs dinâmicamente
 * @author {Jean Varlet}
 * @param {String} - destino
 * @param {String} - modo -> aninhado/sequencia
 * @param {Array} - sizes
 * @param {Array} - ids 
 */
/*
createDivs = (destino, modo, sizes, ids) =>{
	let saida = '';
	let destino = document.getElementById(destino);
	if(modo === 'aninhar'){
		sizes.forEach((valor, i)=>{
			var _div = document.createElement("div");
			var _att = document.createAttribute("class");
			_att.value = valor;
			_div.setAttributeNode(_att);

		})	
	}
	if(modo === 'sequencia'){

	}
	document.destino.appendChild(saida);
}
*/