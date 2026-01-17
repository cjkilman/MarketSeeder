/**
 * Verson: 1.00
  * Import Json Data from Hobo Leaks
  *  Author: CJ Kilman
  *  Free to use and modify, Do not remove header.
  * Requires EveSDE Import.gs
  *
  * Change Log:
  *Adapt SDE script for HOBO Leaks 3/6/2024

  */

/**
* ref: https://blog.ouseful.info/2010/03/11/writing-2d-data-arrays-to-a-google-spreadsheet-from-google-apps-script-making-an-http-post-request-for-csv-data/
 */


function testUpdate()
 {
   const haltFormulas = [[0,0]];
      var thisSpreadSheet = SpreadsheetApp.getActiveSpreadsheet();
      var loadingHelper= thisSpreadSheet.getRangeByName("'Utility'!B3:C3");
      const  backupSettings = loadingHelper.getValues();
      loadingHelper.setValues(haltFormulas);
      try{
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

/**
 * 
 * @param {*} sheetName Name of the Sheet (aka Tab)
 * @param {*} csvFile Name of SED to download from Fuzworks
 */
 function buildHoboSDEs(sdePage) {
  if (sdePage == null)
    throw "sdePage is required";
  console.time("imortSDEinvTypes( sheetName:" + sdePage.sheet + ", csvFile:" + sdePage.csvFile + "  })");
  const jsonData = getHoboLeaksJson(sdePage.csvFile);


  try {

    const activeSheet = SpreadsheetApp.getActiveSpreadsheet();
    var workSheet = activeSheet.getSheetByName(sdePage.sheet);


    workSheet = createOrClearSdeSheet(sdePage.sheet);

  var rows = [],
      data;
      let meep = jsonData.length;
    for (i = 0; i < jsonData.length; i++) {
    for (j in jsonData[i]) {   

      data = jsonData[i][j];

      Logger.log(data);

      rows.push([j, data]);
    }
    }

    var destinationRange = workSheet.getRange(1, 1, rows.length , numCols = rows[0].length);
    destinationRange.setValues(rows);



    deleteBlankColumnsAndColumns(workSheet);
  }
  catch (e) {
    throw e;
  }

  console.timeEnd("imortSDEinvTypes( sheetName:" + sdePage.sheet + ", csvFile:" + sdePage.csvFile + " )")
}


/**
 * pull data from Hobo Leaks
 */
function getHoboLeaksJson(jsonLink) {
  console.time("downloadTextData( csvFile:" + jsonLink + " })");

  const service_url = 'https://sde.hoboleaks.space/tq/' + jsonLink;

    const options = {
      "method" : "GET",
      "contentType" : "application/json"
    };

    var response = UrlFetchApp.fetch(service_url, options);
    if(response.getResponseCode() != 200)
      throw new Error("Hobo Leaks broke with error code:" + response.getResponseCode())
      dat = "["+response.getContentText()+"]";
    return JSON.parse(dat);
}


