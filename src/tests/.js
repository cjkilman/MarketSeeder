function test_sde() {
  const haltFormulas = [[0,0]];
      var thisSpreadSheet = SpreadsheetApp.getActiveSpreadsheet();
      var loadingHelper= thisSpreadSheet.getRangeByName("'Utility'!B3:C3");
      const  backupSettings = loadingHelper.getValues();
      loadingHelper.setValues(haltFormulas);
      try{
              const sdePages = [
                  new SdePage(
                  "SDE_invTypes",
                  "invTypes.csv",
                    // Optional headers,  
                    // invTypes is 100+ megabytes. Select columns needed to help it load faster. 
                    [ "typeID","groupID","typeName","volume"]
                    ),
                new SdePage(
                    "SDE_invVolumes",
                    "invVolumes.csv",
                      []
                      ),
                new SdePage(
                    "SDE_invGroups",
                    "invGroups.csv",
                      ["groupID", "categoryID", "groupName"]
                      )
                  ];
              sdePages.forEach(buildSDEs);
              const hoboSDEPages = [
                new SdePage(
                    "HOBO_Repackaged_Volumes",
                    "repackagedvolumes.json",
                      []
                      ),

                  ];
              hoboSDEPages.forEach(buildHoboSDEs);
            }
      finally{
        // release lock
        loadingHelper.setValues(backupSettings);
      }
}
