function classifyConsumption(){
        let classifier = Number(document.getElementById("classifier".).value);
        if (classifier >= 0 && kWh <= 100) {
         window.alert("Lifeline: Discounted Rate")
        } else if (classifier >= 101 && classifier <= 200) 
         window.alert("Average: Usual Electricity Rate")
        } else if (classifier >= 201 && classifier <=300){
         window.alert("High: High Electricity Rate")
        } else if (classifier >= 500) {
         window.alert("Very High: Heavy Electricity Rate")
        } else {
            document.getElementById("error").innerHTML = "Please insert a value/non-negative number"
        }
    }