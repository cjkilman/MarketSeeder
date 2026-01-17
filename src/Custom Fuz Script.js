
function test_selectedMarketStats(){

  let ids = [
    16297,
    16519,
    8105,
    180,
    16653


  ];
  return market_stats(ids,"station","sell","min",60008494);
}

/**
* Selected Market Stats API for the given types
*
* @param {range} range A vertical range of type_ids.
* @param {string} string location type Market Range. Aceptable values Station, System, Region
* @param {string} string location Id
* @param {string} string "buy" or "sell"
* param {string} string "min"  or "max"
* @param {string} show_colums Show column headers. default:true
* @return result for each type_id.
* @customfunction
*/
  function market_stats(type_ids, location_type, order_type, attribute, location_id,show_colums=true) {

    if (!type_ids) throw 'type_ids is required';
    if(!Array.isArray(type_ids)) type_ids = [type_ids];
    type_ids = type_ids.filter(Number) ;
  
  
    // Configuration Section
    switch(location_type.toLowerCase()){
      case "region":
      case "system":
      case "station":
        location_type = location_type.toLowerCase();
        break;
      default:
       throw new Error("Location Undefined");
    }

        // Configuration Section
        
    if(!order_type) order_type = "sell";
    switch(order_type.toLowerCase()){
      case "buy":
      case "sell":
        order_type = order_type.toLowerCase();
        break;
      default:
       throw new Error("Location Undefined");
    }
    if(!attribute){
      attribute = "max";
      if(order_type = "sell") attribute = "min";
     }

        switch(attribute.toLowerCase()){
      case "max":
      case "min":
      case "median":
        attribute = attribute.toLowerCase();
        break;
      default:
       throw new Error("Location Undefined");
    }
  
var collumn_headers =[
  "type_id",
      //  "weightedAverage", //
    //  "max",
    // "min",
    order_type + "_" + attribute,
    //   "stddev",
      // "median", //
     order_type +  "_volume" ,
    //   "order_count",
    //   "percentile",

  ];



    let price_data;
    let result=[[]];

    if(show_colums) result=[collumn_headers];
    

  // Capture overflow buffer

    price_data = postFetch(type_ids,location_id,location_type);
    for(var i=0 ; i < type_ids.length ; i++)
    {
     let volume = parseInt(price_data[type_ids[i]][order_type]["volume"]);
     if(volume > 0 ){
        var row =[
          parseInt(type_ids[i]),
          parseFloat(price_data[type_ids[i]][order_type][attribute]),
          volume

        ];
     result = result.concat([row]);
     }
    }
 
  
  return result;
  }
