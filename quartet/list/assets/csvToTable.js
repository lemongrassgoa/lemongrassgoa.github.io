var table_target;

(function(){
    
	// Constructor method
	this.CsvToTable = function(){
		this.csvFile = null;

		// Create options by extending defaults with the passed in arugments
    	if (arguments[0] && typeof arguments[0] === "object") {
      		this.options = arguments[0];
            table_target = this.options.target;
    	}

	}

	CsvToTable.prototype.run = function() {
		return buildTable.call(this);
	}

	function getCSV() {
		try{
			var csvfile = this.options.csvFile;
			return new Promise(function(resolve, reject) {
				var request = new XMLHttpRequest();
				request.open("GET", csvfile, true);
				request.onload = function() {
				    if (request.status == 200) {
				        resolve(request.response);
				    } else {
				        reject(Error(request.statusText));
				    }
				};

				request.onerror = function() {
				 	reject(Error('Error fetching data.'));
				};
				request.send();
			});
		}catch(err){
			console.error(err);
		}
	}

    function isNotEmpty(row) {
        return row !== "";
    }

    // polyfill `.filter()` for ECMAScript <5.1
    // `f` must be pure (not modify original array).
    if (!Array.prototype.filter) {
      Array.prototype.filter = function(f) {
        "use strict";
        var p = arguments[1];
        var o = Object(this);
        var len = o.length;
        for (var i = 0; i < len; i++) {
          if (i in o) {
              var v = o[i];
              f.call(p, v, i, o);
          }
        }

        return this;
      };
    }

	function buildTable() {
		getCSV.call(this).then(function(response){
			var allRows = response.split(/\r?\n|\r/).filter(isNotEmpty);
	        var table = '<table id="repertoire-table" class="sortable asc ">';
	        for (var singleRow = 0; singleRow < allRows.length; singleRow++) {
                var table_temp = table, wip = 0;
	            if (singleRow === 0) {
	                table += '<thead id="table-header">';
	                table += '<tr class id="_th">';
	            } else {
	                table += '<tr class="tr-hover">';
	            }
	            var rowCells = allRows[singleRow].split(',');
	            for(var rowCell = 0; rowCell < rowCells.length; rowCell++){
	                if(singleRow === 0){
                        if(rowCell === 0)                                // table HEADER section
                            table += '<th id="composer" class="">';
                        else if(rowCell === 1)
                            table += '<th id="title" class="">';
                        else if(rowCell === 2)
                            table += '<th id="mvt" class="">';
                        else if(rowCell === 3)
                            table += '<th id="worknum" class="">';
                        else if(rowCell === 4)
                            table += '<th id="genre" class="">';
                        table += rowCells[rowCell];
	                    table += '</th>';
	                } else {                                            // table BODY section
                        if(rowCell === 0){
                            table += '<td class="composer" style="font-weight: bold;">';
                            let temp = rowCells[rowCell].replace(";", ",");
                            console.log(temp);
                            rowCells[rowCell] = temp;
                        }
                        else if (rowCell === 1){
                            table += '<td class="title">';
                        }
                        else if (rowCell === 2){
                            table += '<td class="mvt">';
                        }
                        else if (rowCell === 3){
                            table += '<td class="worknum">';
                        }
                        else if (rowCell === 4){
                            table += '<td class="genre">';
                        }
                        table += rowCells[rowCell];
	                    table += '</td>';
	                }
	            }
	            if (singleRow === 0) {
	                table += '</tr>';
	                table += '</thead>';
	                table += '<tbody>';
	            } else {
	                table += '</tr>';
	            }
                if(wip){
                    table = table_temp;
                    wip=0;
                }
	        }
	        table += '</tbody>';
	        table += '</table>';



            document.getElementById(table_target).innerHTML += table;
            // var player = new AudioPlayer();
		}, function(error){
			console.error(error);
		});
	}
}());

