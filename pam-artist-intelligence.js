(function(){
  "use strict";
  const period = document.getElementById("period");
  const exportButton = document.getElementById("export-summary");
  const chart = document.getElementById("trend-chart");
  if (!period || !exportButton || !chart) return;

  const reports = {
    "30": {plays:"12,480",listeners:"4,260",followers:"836",earnings:"K 426.80",playsChange:"↑ 18.4% vs previous period",listenersChange:"↑ 11.2% vs previous period",followersChange:"↑ 7.6% vs previous period",bars:[34,48,42,63,55,74,61,82,69,92,77,100],labels:["W1","W2","W3","W4","W5","W6","W7","W8","W9","W10","W11","W12"]},
    "90": {plays:"31,920",listeners:"10,840",followers:"836",earnings:"K 1,092.40",playsChange:"↑ 22.1% vs previous period",listenersChange:"↑ 14.8% vs previous period",followersChange:"↑ 12.3% vs previous period",bars:[30,38,35,52,47,59,63,55,71,78,86,100],labels:["1","2","3","4","5","6","7","8","9","10","11","12"]},
    "365": {plays:"118,600",listeners:"36,420",followers:"836",earnings:"K 4,860.00",playsChange:"↑ 31.6% vs previous year",listenersChange:"↑ 25.4% vs previous year",followersChange:"↑ 19.7% vs previous year",bars:[20,25,32,28,40,46,42,58,61,70,84,100],labels:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]}
  };

  function render(){
    const report = reports[period.value] || reports["30"];
    ["plays","listeners","followers","earnings","plays-change","listeners-change","followers-change"].forEach(id=>{
      const node=document.getElementById(id);
      const key=id.replace("-change","");
      if(node) node.textContent=report[id] || report[key+"Change"] || "";
    });
    chart.replaceChildren();
    report.bars.forEach((value,index)=>{
      const column=document.createElement("div");
      column.className="bar-column";
      const bar=document.createElement("div");
      bar.className="bar";
      bar.style.height=value+"%";
      bar.setAttribute("aria-hidden","true");
      const label=document.createElement("span");
      label.className="bar-label";
      label.textContent=report.labels[index];
      column.append(bar,label);
      chart.append(column);
    });
    chart.setAttribute("aria-label","Illustrative plays trend for the selected reporting period");
  }

  period.addEventListener("change",render);
  exportButton.addEventListener("click",function(){
    const report=reports[period.value] || reports["30"];
    const lines=[
      "Pacific AI Music — Artist Intelligence (Prototype)",
      "Reporting period: "+period.options[period.selectedIndex].text,
      "DATA STATUS: Illustrative sample data only; not connected to a creator account.",
      "Total plays: "+report.plays,
      "Unique listeners: "+report.listeners,
      "Followers: "+report.followers,
      "Illustrative earnings: "+report.earnings,
      "",
      "This file is a demonstration summary, not an accounting statement or payout record."
    ];
    const blob=new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"});
    const url=URL.createObjectURL(blob);
    const link=document.createElement("a");
    link.href=url;
    link.download="pam-artist-intelligence-sample.txt";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });
  render();
})();