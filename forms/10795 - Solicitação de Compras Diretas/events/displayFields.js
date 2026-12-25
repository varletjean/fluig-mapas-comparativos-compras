function displayFields(form,customHTML){
	
	form.setShowDisabledFields(true);	
	
	var modoVisualizacao = form.getFormMode();
	var atividade = getValue("WKNumState");	
	
	var numProces = getValue("WKNumProces");
	var numproc = parseInt(getValue("WKNumProces"));
	
	var habilitar = true; // Informe True para Habilitar ou False para Desabilitar os campos
	
    var mapaForm = new java.util.HashMap();
    mapaForm = form.getCardData();
    var it = mapaForm.keySet().iterator();     
    while (it.hasNext()) { // Laço de repetição para habilitar/desabilitar os campos
        var key = it.next();
        form.setEnabled(key, habilitar);
    }
    
    customHTML.append("<script>");
	customHTML.append("var ATIVIDADE_ATUAL = "+ atividade + ";" );
	customHTML.append("var MODO_ATUAL = '"+ modoVisualizacao + "';" );
	customHTML.append("</script>");		
    customHTML.append("<script>");
    customHTML.append("\n   var WKAtv     =  " + atividade + ";");
    customHTML.append("\n   var WKProc    =  " + numProces + ";");
    customHTML.append("\n   var isMobile  =  " + form.getMobile() + ";");
    customHTML.append("\n </script>"); 
    

      
}