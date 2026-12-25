var matricula, modo, atividade;
var tenant,rootFolder;
var srvUrl = parent.WCMAPI.serverURL;
function loadScript(){
	var matriculaUser = $("#matriculaLogado").val();
	var tenant,rootFolder;
    var srvUrl = parent.WCMAPI.serverURL;
	if(srvUrl.indexOf('fluighomolog') != -1){
		tenant = 1;
		rootFolder = 10791;
	}else{
		tenant = 'SEBRAEPE';
		rootFolder = 17991; // Checar folderId
	}
	if(isMobile){
		loadMobile(ATIVIDADE_ATUAL, '1594', MODO_ATUAL); 
	}else{
		$("document").ready(function(){
			console.log('ATIVIDADE->' + ATIVIDADE_ATUAL);
			matricula = parent.WCMAPI.getUserCode();
			modo = MODO_ATUAL;
			atividade = ATIVIDADE_ATUAL;	
			loadDesktop(atividade, matricula, modo, isMobile, rootFolder);
			$("main").css("margin-left", "15px");	
			if(ATIVIDADE_ATUAL != 0 && ATIVIDADE_ATUAL != 4){
				$("#enviarbtn").text('Enviar Solicitação');
				document.querySelector(".dropdown").classList.toggle("d-none");
				document.querySelector("#dropdownBTN").onclick = function() { document.getElementById("myDropdown").classList.toggle("show");	}
				document.querySelector("[data-dropdown-transfer]").onclick = function(){
					parent.document.querySelector("#optionList").querySelector("[data-transfer]").click();
				}
			}
		});
	}
}

window.onclick = function(event) {// Close the dropdown menu if the user clicks outside of it
	if (!event.target.matches('#dropdownBTN')) {
		var dropdowns = document.getElementsByClassName("dropdown-content");
		var i;
		for (i = 0; i < dropdowns.length; i++) {
			var openDropdown = dropdowns[i];
			if (openDropdown.classList.contains('show')) {
				openDropdown.classList.remove('show');
			}
		}
	}
}