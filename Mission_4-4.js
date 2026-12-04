function omikujishow(){
  var omikuji = new Array(
    "大吉",
    "中吉","中吉",
    "小吉","小吉","小吉",
    "吉","吉","吉","吉",
    "末吉","末吉","末吉",
    "凶",
    "大凶"
    );
  
  var number1 = Math.random();
  var number2 = number1 * omikuji.length;
  var number = Math.floor(number2);
  var message = omikuji[number];

  var object = document.getElementById("omikuji");
  object.innerText = message;
  var btn=document.getElementById("btn");
  btn.innerText="もう一度引く";

  if(message == "大吉"){object.style.coler="red";}
  else if (message == "中吉"){object.style.coler="orange";}
  else if(message == "吉"){object.style.coler="green";}
  else if(message == "末吉"){object.style.coler="purple";}
  else if(message == "凶"){object.style.coler="blue";}
  else if(message == "大凶"){object.style.coler="black";}
}