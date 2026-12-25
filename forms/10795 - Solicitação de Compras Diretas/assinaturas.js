/**
 * @function retornaSolsAssinaturas() - Consulta se existem solicitações de assinaturas para o nrSolicitacao no param
 * @author {Jean Varlet}
 * @param {int} - nrSolicitacao
 * @param {int} - atividade
 */
 function retornaSolsAssinaturas(atividade, nrSolicitacao){
    let cst1 = DatasetFactory.createConstraint('idSolComprasDiretas', nrSolicitacao, nrSolicitacao, ConstraintType.MUST);
    let ret = DatasetFactory.getDataset('ds_coleta_assinaturas', null, [cst1], null);
    if(!jQuery.isEmptyObject(ret) && atividade == "40"){
        if(ret.values.length){
            for(let i = 0; i < ret.values.length; i++){
				var _situacao = [];
				
				if(ret.values[i].dataEtapa1 == null || ret.values[i].dataEtapa1 == 'null' || ret.values[i].dataEtapa1 == ''){
					_situacao.push('false');		
				}else{
					_situacao.push('true');	
				}
				if(ret.values[i].dataEtapa2 == null || ret.values[i].dataEtapa2 == 'null' || ret.values[i].dataEtapa2 == ''){
					_situacao.push('false');		
				}else{
					_situacao.push('true');	
				}
				if(ret.values[i].dataEtapa3 == null || ret.values[i].dataEtapa3 == 'null' || ret.values[i].dataEtapa3 == ''){
					_situacao.push('false');		
				}else{
					_situacao.push('true');	
					
				}
				var _codigo = "";
				if(ret.values[i].nrSolicitacao == null || ret.values[i].nrSolicitacao == 'null' || ret.values[i].nrSolicitacao == ''){
					_codigo = '0000';
				}else{
					_codigo = ret.values[i].nrSolicitacao;
				}

				appendStatusAss(_codigo, ret.values[i].dataStartProcess, _situacao);
            }    
        }else{
            console.log('Nenhuma Solicitação de assinatura encontrada')
        }
    }
}
/** 
 * @function appendStatusAss() - Adiciona status das assinaturas retornadas por dadosSolAssinaturas()
 * @author {Jean Varlet}
 * @param {int} - codigo  -> codigo da solicitacão de assinatura de  -
 * @param {Date} - data de abertura da solicitação de assinaturas
 * @param {string} - texto da situação atual da solicitação
 */
function appendStatusAss(codigo,dtAbertura, situacao){
	let arrIcons = ['<i class="fluigicon fluigicon-enrollment-verified icon-md success" style="color:green"></i>', 
					'<i class="fluigicon fluigicon-test-refresh icon-md warning" style="color:orange"></i>'];
	let linkSolicitacao ='<a src="#">Acessar </a>';
	let status= '';
	if(findLastState(situacao) == 0){
		status = 'Aguardando Assinatura do Fornecedor';	
	}
	else if(findLastState(situacao) == 2){
		status = 'Aguardando Assinatura da Direção';		
	}
	else if(findLastState(situacao) == 1){
		status = 'Aguardando Assinatura Gerente';		
	}
    $("#dvAssinaturas").append(
        '<div class="row">'+
        '    <div class="col-md-2">'+
        '        <h3>Solicitação</h3>'+
		'        <h4>'+codigo+'</h4>'+
		'    </div>'+
        '    <div class="col-md-3">'+
        '        <h3>Data Abertura</h3>'+
        '        <h4>'+dtAbertura+'</h4>'+
        '    </div>'+
        '    <div class="col-md-5">'+
        '        <h3>Situação Atual</h3>'+
        '        <h4>'+status+'</h4>'+
        '    </div>'+
        '    <div class="col-md-2">'+
        '        <h3>Solicitação</h3>'+
        '        <h4>'+linkSolicitacao+'</h4>'+
        '    </div>'+
		'</div><!--row-->'+
		
		'<div class="row" id="detalhes___'+codigo+'" style="display:none;">'+
		'    <div class="col-md-4 .fs-txt-center" id="etapa1___'+codigo+'">'+
		'		<h3>Assinatura do Gerente</h3>'+
		'    </div>'+
		'    <div class="col-md-4 .fs-txt-center" id="etapa2___'+codigo+'">'+
        '		<h3>Assinatura do Fornecedor</h3>'+ 
		'    </div>'+
		'    <div class="col-md-4 .fs-txt-center" id="etapa3___'+codigo+'">'+
        '		<h3>Assinatura da Direção</h3>'+ 
		'    </div>'+
		'</div><!--row-->'+
		'<div class="row" >'+
		'    <div class="col-md-12 fs-txt-center">'+
        '		<i class="fluigicon fluigicon-chevron-down icon-md " id="expand___'+codigo+'" style="color:blue;"></i>'+
		'    </div>'+
		'</div><!--row-->'
	)
	
	$("#expand___"+codigo).click(function(){
		if($("#detalhes___"+codigo).is(":visible")){
			$(this).removeClass('fluigicon-chevron-up');
			$(this).addClass('fluigicon-chevron-down');
			$("#detalhes___"+codigo).fadeOut();
	
		}else{
			$(this).removeClass('fluigicon-chevron-down');
			$(this).addClass('fluigicon-chevron-up');
			$("#detalhes___"+codigo).fadeIn();
		}
	});

	if(situacao.length){
		for(let i = 0; i < situacao.length; i++){
			var pos = i + 1;
			if(situacao[i] === 'true'){
				$("#etapa"+pos+"___"+codigo).append(arrIcons[0]);
			}else{
				$("#etapa"+pos+"___"+codigo).append(arrIcons[1]);

			}

		}
	}
}
/** 
 * @function findLastState() - 
 */
function findLastState(arrTeste){
    if(arrTeste.length){
        
        for(let i = parseInt(arrTeste.length); i > 0; i--){
            var pos = i - 1;
            if(arrTeste[pos] === 'true'){
                console.log('Achei true em '+ pos )
                return  pos;
                
            }
        }
        
    }
}