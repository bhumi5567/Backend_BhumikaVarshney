function f1(){
  console.log("Bhumika");
}

module.exports=f1;

function add(){
  return 4+5;
}
function subtract(){
  return 5-4;
}

module.exports={
  add,
  subtract
};

exports.multiply=function(a,b){
  return a*b;
}