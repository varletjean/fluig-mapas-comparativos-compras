/**
 * @function viewMode() - responsável pelo modo de visualização do formulário
 * @param {String} - mode - 
 */
viewMode = (mode, atividade) => {
    console.log(`viewMode()-> ${atividade} - ${mode}`)
    var myLoading = FLUIGC.loading(window);
    myLoading.show();
    if(mode !== undefined && mode === 'VIEW'){
        showDiv('headerDesktop');
        
        $(`#headerDtSolicitacao`).text($("#dataSolicitacao").val());
        $(`#nomeResponsavelSol`).text($("#nomeSolicitante").val());
		if(atividade == "5"){
			hideDiv('additens', 'dvDataEntrega', 'dvCancelUABS', 'dvAprovUABS');
			showDiv('assistenteUABS', 'dvAnalAssUABS', 'itensSolicitacao', 'inicio', 'dadosSolicitante', 'dv1ajusteUABS', 'dvCancelUABS');
			$("p", $("#tituloEtapa")).text('COMPRAS UABS');
				
		}
		if(atividade == "12"){ //Ajuste de solicitação
			hideDiv('dvGerarMovimentos');
			showDiv('inicio','itensSolicitacao', 'dvDataEntrega', 'dadosSolicitante','additens','dvDataEntrega', 'ajusteSolicitante', 'orcamentoDisp','dvAnexarProp' );
			$("p", $("#tituloEtapa")).text('AJUSTE DA SOLICITAÇÃO');
			$('#conteudoAjusUABS').text($('#descAjustUABS').val().toString());		
		}
		if(atividade == "18"){
			hideDiv('dvGerarMovimentos');
			showDiv('gerenteValor', 'divBtnEnviar');
			$("p", $("#tituloEtapa")).text('GERENTE AVALIA VALOR EXCEDENTE DE COMPRAS DIRETAS');
			textAprovGerente();
			$("#decisaoGerenteAprov").val('nao');
		}
		if(atividade == "25"){
			showDiv('itensSolicitacao', 'dadosSolicitante', 'inicio',  'assistenteUABS',  'dvAjustAnUABS', 'mapadePrecos', 'observacoes' );
			hideDiv('additens', 'dvDataEntrega'  , 'dvCancelUABS', 'dvGerarMovimentos', 'dvDetalhesMov', 'addObs', 'dvInsereCotacoes', 'gerarMovimentos');
			$("p", $("#tituloEtapa")).text('REVISÃO JURÍDICO');	
		}
		if(atividade == "29"){
			
			$("p", $("#tituloEtapa")).text('AJUSTE UABS');
            hideDiv('additens', 'dvDataEntrega', 'dvGerarMovimentos', 'addObs');
			showDiv('assistenteUABS', 'dvAnalAssUABS', 'itensSolicitacao', 'inicio', 'dadosSolicitante', 'dv1ajusteUABS', 'dvCancelUABS');
			$("p", $("#tituloEtapa")).text('COMPRAS UABS');
		}
		if(atividade == "32"){
			showDiv('dvSwitchCancUABS', 'analiseDaf', 'inicio', 'dadosSolicitante', 'assistenteUABS', 'mapadePrecos', 'dvDAFAjuste');
			hideDiv('dvAjustAnUABS', 'additens', 'dvDataEntrega', 'dvInsereCotacoes', 'dvGerarMovimentos', 'dvDetalhesMov');
			$("p", $("#tituloEtapa")).text('HOMOLOGAÇÃO - DAF');
		}
		if(atividade == "36"){
			hideDiv('dvGerarMovimentos');
			$("p", $("#tituloEtapa")).text('ANÁLISE DE SOLICITAÇÃO DE COMPRAS DIRETAS - AJU ');
		}
		if(atividade == "38"){
			$("p", $("#tituloEtapa")).text('ENVIO DE AF DE COMPRAS DIRETAS - ');
			showDiv('inicio','dadosSolicitante','mapadePrecos','enviaAFForn', 'enviarAf');
			hideDiv('dvDataEntrega','dvInsereCotacoes', 'dvGerarMovimentos', 'addObs');
		}
		if(atividade == "40"){
			$("p", $("#tituloEtapa")).text('AGUARDANDO ASSINATURAS - AF');
			showDiv(/*'aguardaAssinaturas',*/'inicio','dadosSolicitante','mapadePrecos');
			hideDiv('dvDataEntrega','dvInsereCotacoes', 'dvGerarMovimentos', 'addObs');
		} 
        viewLoaders(mode, atividade);
		$(`.fluigicon-trash`).hide();
		disableSelections(atividade);		
    }
	setTimeout(function(){
		myLoading.hide();
	},2000)
}

viewLoaders = (modo, atividade) => {
    if(modo === 'VIEW'){
        showNaturezas(5);
        setTimeout(function(){
            $(".fluigicon-trash", $("#itensSolicitacao")).hide();
            correctIds(atividade);
        },500);
	    setTimeout(function(){
            fnDadosSolicitacao($("#nrSolicitacao").val(), atividade );
            parseItensRateios(atividade);   
        },1000);
        if( atividade > 5 && atividade != 12){
            setTimeout(function(){
                parseCotacoesMapa(atividade);
                navMapasCompras(5);	
                fillObs(atividade);
                checkSwitchForn(); //necessário desabilitar os switchs inicializados
            },1200);
        }
	    setTimeout(function(){
            hideDiv('divBtnEnviar', 'descCancelUABS', 'dvGerarMovimentos');
        },1500)
    }
    
}