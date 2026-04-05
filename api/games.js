module.exports = async function(req,res){
res.json({
games:[
{home:"Molinense",away:"UCAM Murcia B",gfHome:40,gaHome:30,gfAway:45,gaAway:28,oddHome:2.6,oddAway:2.4,league:"small"},
{home:"Time fraco",away:"Time forte",gfHome:10,gaHome:8,gfAway:50,gaAway:10,oddHome:1.4,oddAway:6,league:"big"}
]
});
}
