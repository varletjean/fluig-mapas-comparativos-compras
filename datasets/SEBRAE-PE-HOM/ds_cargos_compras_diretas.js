function defineStructure() {

}
function onSync(lastSyncDate) {

}
function createDataset(fields, constraints, sortFields) {
	
	var newDataset = DatasetBuilder.newDataset();
    var dataSource = "/jdbc/FluigDSRM";
    var ic = new javax.naming.InitialContext();
    var ds = ic.lookup(dataSource);
    var created = false;
	var filtro = "";
    
    
 
 
    if (constraints != null) {
      for (var i = 0; i < constraints.length; i++) {

           if (constraints[i].fieldName == "CHAPA" && constraints[i].initialValue != "") {
 
                filtro += " AND PFUNC.CHAPA  = '" +constraints[i].initialValue + "'";
             
           }
          
       }
   }
    
    var myQuery = 	" SELECT DISTINCT " +
					" 'PE00' + RIGHT(PFUNC.CHAPA, 4) CHAPA " +
    				" , PFUNC.NOME " +
    				" , PFUNC.CODFUNCAO " +
				    " , PFUNCAO.NOME FUNCAO " +
				    " from PFUNCAO, PFUNC " +
				    " WHERE INATIVA = 0 " +
				    " 			AND PFUNC.CODCOLIGADA = PFUNCAO.CODCOLIGADA AND PFUNC.CODFUNCAO = PFUNCAO.CODIGO " +
				  //" 			AND (PFUNCAO.NOME LIKE 'ANA%' OR PFUNCAO.NOME LIKE 'GERE%') " +
				    " 			AND PFUNC.CODSITUACAO <> 'D' " +
					 
					filtro;
				    //" 			ORDER BY PFUNC.NOME, FUNCAO ";
    
    try {
        var conn = ds.getConnection();
        var stmt = conn.createStatement();
        var rs = stmt.executeQuery(myQuery);
        var columnCount = rs.getMetaData().getColumnCount();
        while (rs.next()) {
            if (!created) {
                for (var i = 1; i <= columnCount; i++) {
                    newDataset.addColumn(rs.getMetaData().getColumnName(i));
                }
                created = true;
            }
            var Arr = new Array();
            for (var i = 1; i <= columnCount; i++) {
                var obj = rs.getObject(rs.getMetaData().getColumnName(i));
                if (null != obj) {
                    Arr[i - 1] = rs.getObject(rs.getMetaData().getColumnName(i)).toString();
                } else {
                    Arr[i - 1] = "null";
                }
            }
            newDataset.addRow(Arr);
        }
    } catch (e) {
        log.error("ERRO==============> " + e.message);
    } finally {
        if (stmt != null) {
            stmt.close();
        }
        if (conn != null) {
            conn.close();
        }
    }
    return newDataset;
}

function onMobileSync(user) {

}