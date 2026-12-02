import React,{useState,useEffect} from "react";
import {createRoot} from "react-dom/client";
import htm from "htm";
import {onAuthStateChanged,signInWithPopup,signOut} from "firebase/auth";
import {doc,getDoc,setDoc} from "firebase/firestore";
import {auth,db,provider,configured} from "./firebase.js";
import PHOTO from "./assets/founder.jpg";
import "./styles.css";
const html=htm.bind(React.createElement);
const M={};"1|E|Two Sum;2|M|Add Two Numbers;3|M|Longest Substring Without Repeating Characters;4|H|Median of Two Sorted Arrays;5|M|Longest Palindromic Substring;7|M|Reverse Integer;9|E|Palindrome Number;11|M|Container With Most Water;13|E|Roman to Integer;14|E|Longest Common Prefix;15|M|3Sum;17|M|Letter Combinations of a Phone Number;18|M|4Sum;19|M|Remove Nth Node From End of List;20|E|Valid Parentheses;21|E|Merge Two Sorted Lists;22|M|Generate Parentheses;23|H|Merge k Sorted Lists;25|H|Reverse Nodes in k-Group;26|E|Remove Duplicates from Sorted Array;27|E|Remove Element;31|M|Next Permutation;33|M|Search in Rotated Sorted Array;42|H|Trapping Rain Water;48|M|Rotate Image;49|M|Group Anagrams;51|H|N-Queens;53|M|Maximum Subarray;54|M|Spiral Matrix;55|M|Jump Game;56|M|Merge Intervals;57|M|Insert Interval;62|M|Unique Paths;70|E|Climbing Stairs;73|M|Set Matrix Zeroes;75|M|Sort Colors;76|H|Minimum Window Substring;78|M|Subsets;79|M|Word Search;88|E|Merge Sorted Array;91|M|Decode Ways;98|M|Validate Binary Search Tree;100|E|Same Tree;102|M|Binary Tree Level Order Traversal;104|E|Maximum Depth of Binary Tree;105|M|Construct Binary Tree from Preorder and Inorder Traversal;118|E|Pascal’s Triangle;121|E|Best Time to Buy and Sell Stock;124|H|Binary Tree Maximum Path Sum;125|E|Valid Palindrome;127|H|Word Ladder;128|M|Longest Consecutive Sequence;133|M|Clone Graph;136|E|Single Number;138|M|Copy List with Random Pointer;139|M|Word Break;141|E|Linked List Cycle;143|M|Reorder List;146|M|LRU Cache;152|M|Maximum Product Subarray;153|M|Find Minimum in Rotated Sorted Array;162|M|Find Peak Element;169|E|Majority Element;189|M|Rotate Array;190|E|Reverse Bits;191|E|Number of 1 Bits;198|M|House Robber;200|M|Number of Islands;206|E|Reverse Linked List;207|M|Course Schedule;208|M|Implement Trie (Prefix Tree);210|M|Course Schedule II;211|M|Design Add and Search Words Data Structure;212|H|Word Search II;213|M|House Robber II;215|M|Kth Largest Element in an Array;217|E|Contains Duplicate;226|E|Invert Binary Tree;230|M|Kth Smallest Element in a BST;235|M|Lowest Common Ancestor of a Binary Search Tree;236|M|Lowest Common Ancestor of a Binary Tree;238|M|Product of Array Except Self;239|H|Sliding Window Maximum;242|E|Valid Anagram;252|E|Meeting Rooms;253|M|Meeting Rooms II;261|M|Graph Valid Tree;268|E|Missing Number;271|M|Encode and Decode Strings;283|E|Move Zeroes;295|H|Find Median from Data Stream;297|H|Serialize and Deserialize Binary Tree;300|M|Longest Increasing Subsequence;322|M|Coin Change;323|M|Number of Connected Components in an Undirected Graph;338|E|Counting Bits;347|M|Top K Frequent Elements;371|M|Sum of Two Integers;377|M|Combination Sum IV;394|M|Decode String;410|H|Split Array Largest Sum;417|M|Pacific Atlantic Water Flow;424|M|Longest Repeating Character Replacement;435|M|Non-overlapping Intervals;540|M|Single Element in a Sorted Array;560|M|Subarray Sum Equals K;572|E|Subtree of Another Tree;647|M|Palindromic Substrings;767|M|Reorganize String;875|M|Koko Eating Bananas;904|M|Fruit Into Baskets;994|M|Rotting Oranges;1143|M|Longest Common Subsequence;1757|E|Recyclable and Low Fat Products;1768|E|Merge Strings Alternately;1929|E|Concatenation of Array;2235|E|Add Two Integers;2667|E|Create Hello World Function".split(";").forEach(s=>{const[i,d,t]=s.split("|");M[i]={id:i,d,t}});
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const PR=new Set(["252","253","261","271","323"]);
const mk=s=>s.split(",").map(x=>{const[a,b]=x.split(":");return{...M[a],f:b?+b:0}});
const B75={"Array":"1,121,217,238,53,152,153,33,15,11","Binary":"371,191,338,268,190","Dynamic Programming":"70,322,300,1143,139,377,198,213,91,62,55","Graph":"133,207,417,200,128,261,323","Interval":"57,56,435,252,253","Linked List":"206,141,21,23,19,143","Matrix":"73,54,48,79","String":"3,424,76,242,49,20,125,5,647,271","Tree":"104,100,226,124,102,297,572,105,98,230,235,208,211,212","Heap":"347,295"};
const L={
blind75:{k:"Blind 75",t:"Blind 75",d:"The classic 75 problems, grouped by pattern. Finish one topic at a time.",g:Object.entries(B75).map(([n,s])=>({n,i:mk(s)}))},
microsoft:{k:"Microsoft 50",t:"StalWart 50 Microsoft",d:"The 50 most-asked Microsoft problems, ranked by how often they appear.",g:[{i:mk("1:100,2:81,5:81,3:80,42:79,146:78,121:78,4:75,15:75,53:75,88:74,200:73,560:73,56:73,14:72,9:72,11:71,20:71,26:71,169:70,49:70,13:69,33:69,31:67,48:67,54:67,70:67,21:66,2667:66,23:65,206:65,1768:65,875:65,22:65,238:64,283:64,75:64,7:63,128:63,25:62,162:62,242:62,189:62,215:60,1757:60,125:60,540:60,297:59,198:59,17:59")}]},
google:{k:"Google 50",t:"StalWart 50 Google",d:"The 50 most-asked Google problems, ranked by how often they appear.",g:[{i:mk("1:100,2:79,4:74,42:74,14:73,9:73,3:73,15:72,121:72,88:71,128:70,1768:70,5:70,2667:69,11:68,169:67,20:66,1757:66,7:66,13:66,26:66,560:66,56:65,200:65,53:65,70:64,21:62,22:61,31:61,206:59,54:59,253:59,1929:59,2235:59,283:58,394:58,875:58,33:58,27:58,146:58,347:58,410:58,51:57,242:57,17:57,198:57,18:57,55:57,118:57,136:57")}]},
amazon:{k:"Amazon 50",t:"StalWart 50 Amazon",d:"The 50 most-asked Amazon problems, ranked by how often they appear.",g:[{i:mk("1:100,146:89,42:88,200:86,3:85,121:84,49:81,2:80,5:79,15:78,767:78,4:77,11:77,56:77,207:75,875:75,20:74,23:74,994:74,14:73,560:73,53:72,347:72,33:72,88:71,9:71,128:71,236:70,138:70,169:70,22:69,127:68,55:68,238:68,198:67,70:67,17:67,21:67,210:66,239:66,54:65,79:65,242:64,78:64,26:64,904:64,48:64,31:63,295:63,322:63")}]}};
const TR=["blind75","microsoft","google","amazon"];
const SOON={sheet:["StalWart Sheet","A single curated sheet with the patterns, notes and revision plan that tie every list together."],system:["System Design","Structured system design prep: building blocks, case studies and interview walkthroughs."]};
const ls={g(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const route=()=>(location.hash||"#home").slice(1);
const DN={E:"Easy",M:"Medium",H:"Hard"};
const G=html`<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.4 28.7A14.500 14.500 0 0 1 9.5 24c0-1.6.3-3.200.9-4.700l-7.800-6.100A24 24 0 0 0 0 24c0 3.900.9 7.500 2.600 10.800l7.800-6.100z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.500-5.800c-2.100 1.400-4.800 2.300-8.400 2.300-6.300 0-11.700-4.100-13.600-9.800l-7.800 6.100C6.500 42.600 14.600 48 24 48z"/></svg>`;
function Nav({r,th,tt,user,busy,login,logout}){const items=[["home","Home"],...TR.map(k=>[k,L[k].k]),["sheet","Sheet"],["system","System Design"]];
return html`<nav><div class="wrap"><a class="logo" href="#home">Stal<b>Wart</b></a>
<div class="links">${items.map(([k,n])=>html`<a key=${k} href=${"#"+k} class=${r===k?"on":""}>${n}</a>`)}</div>
<div class="auth">${user?html`<span class="sync mono">${busy?"Syncing…":"Saved to account"}</span><img class="av" src=${user.photoURL||""} alt=${user.email} title=${user.email+" (click to sign out)"} onClick=${logout} style=${{cursor:"pointer"}} referrerpolicy="no-referrer"/>`:html`<button class="gbtn" onClick=${login}>${G}<span>Sign in with Google</span></button>`}
<button class="tg" onClick=${tt} aria-label="Toggle theme">${th==="dark"?"☀":"☾"}</button></div></div></nav>`}
function Row({p,done,tog}){const d=done[p.id];
return html`<div class=${"row"+(d?" d":"")}><input type="checkbox" checked=${!!d} onChange=${()=>tog(p.id)} aria-label=${"Mark "+p.t+" done"}/>
<span class="n mono">${p.id}</span>
<span><a class="t" target="_blank" rel="noopener noreferrer" href=${"https://leetcode.com/problems/"+slug(p.t)+"/"}>${p.t}</a>${PR.has(p.id)?html`<span class="pr">Premium</span>`:null}</span>
<span class=${"df mono "+p.d}>${DN[p.d]}</span>
<span class="fq mono">${p.f?html`<i style=${{width:p.f*.5+"px"}}></i>${p.f}`:null}</span></div>`}
function ListPage({c,done,tog}){const[q,setQ]=useState(""),[df,setDf]=useState("");
const all=c.g.flatMap(g=>g.i),n=all.filter(p=>done[p.id]).length;
const gs=c.g.map(g=>({...g,i:g.i.filter(p=>(!df||p.d===df)&&p.t.toLowerCase().includes(q.toLowerCase()))})).filter(g=>g.i.length);
return html`<div class="wrap"><div class="ph1"><h1>${c.t}</h1><p class="sub">${c.d}</p>
<div class="mono" style=${{fontSize:13}}>${n} / ${all.length} solved</div><div class="bar"><i style=${{width:n/all.length*100+"%"}}></i></div></div>
<div class="tools"><input placeholder="Search problems" value=${q} onInput=${e=>setQ(e.target.value)} aria-label="Search problems"/>
<div class="chips">${[["","All"],["E","Easy"],["M","Medium"],["H","Hard"]].map(([k,l])=>html`<button key=${k} class=${df===k?"on":""} onClick=${()=>setDf(k)}>${l}</button>`)}</div></div>
${gs.length?gs.map((g,i)=>html`<div key=${i}>${g.n?html`<div class="grp">${g.n} <span class="mono" style=${{color:"var(--mu)",fontSize:12}}>${g.i.length}</span></div>`:null}<div class="tb">${g.i.map(p=>html`<${Row} key=${p.id} p=${p} done=${done} tog=${tog}/>`)}</div></div>`):html`<div class="tb"><div class="empty">No problems match. Clear the search or pick All.</div></div>`}</div>`}
function Home({done}){const u=Object.keys(M).length,tot=TR.reduce((a,k)=>a+L[k].g.reduce((b,g)=>b+g.i.length,0),0);
return html`<div class="wrap"><section class="hero"><div>
<h1>Prepare like the interview has already started.</h1>
<p class="lead">StalWart is a focused problem bank for engineers aiming at Microsoft, Google and Amazon. Ranked lists, one tracker, no noise.</p>
<div class="cta"><a class="btn p" href="#blind75">Start Blind 75</a><a class="btn" href="#microsoft">Browse company lists</a></div></div>
<div class="ph"><img src=${PHOTO} alt="Founder of StalWart, seated in a suit with a Microsoft lanyard"/><div class="tag mono"><i>●</i> Built by someone who’s been in the room</div></div></section>
<div class="stats"><div><b>${u}</b><span>unique problems</span></div><div><b>${tot}</b><span>listings across 4 tracks</span></div><div><b>3</b><span>company lists, ranked</span></div><div><b>${Object.keys(done).length}</b><span>solved by you</span></div></div>
<h2>Pick a track</h2><p class="sub">Every problem opens directly on LeetCode in a new tab.</p>
<div class="grid">${TR.map(k=>html`<a key=${k} class="card" href=${"#"+k}><h3>${L[k].t}</h3><p>${L[k].d}</p><div class="m mono">${L[k].g.reduce((a,g)=>a+g.i.length,0)} problems</div></a>`)}
${Object.keys(SOON).map(k=>html`<a key=${k} class="card soon" href=${"#"+k}><h3>${SOON[k][0]}</h3><p>${SOON[k][1]}</p><div class="m mono">Coming soon</div></a>`)}</div>
<div class="quote"><p>Nobody is born ready for the loop. The ones who get the offer simply showed up for one more problem than everyone else.</p><span>The StalWart principle</span></div></div>`}
function Soon({k}){return html`<div class="wrap big"><h1>${SOON[k][0]}</h1><p class="lead" style=${{margin:"0 auto 24px"}}>${SOON[k][1]}</p><p class="mono" style=${{color:"var(--ac)"}}>Coming soon</p><a class="btn" href="#home">Back to home</a></div>`}
const ckey=u=>"sw-done"+(u?"-"+u.uid:"");
function App(){const[r,setR]=useState(route()),[done,setDone]=useState(()=>ls.g("sw-done",{})),[user,setUser]=useState(null),[busy,setBusy]=useState(false),[err,setErr]=useState(""),
[th,setTh]=useState(()=>ls.g("sw-th",null)||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"));
useEffect(()=>{const f=()=>{setR(route());scrollTo(0,0)};addEventListener("hashchange",f);return()=>removeEventListener("hashchange",f)},[]);
useEffect(()=>{document.documentElement.dataset.theme=th;ls.s("sw-th",th)},[th]);
useEffect(()=>{if(!configured)return;return onAuthStateChanged(auth,async u=>{
 if(!u){setUser(null);setDone(ls.g("sw-done",{}));return}
 setUser(u);setBusy(true);
 try{const snap=await getDoc(doc(db,"users",u.uid));const remote=snap.exists()?snap.data().done||{}:{};
  const merged={...remote,...ls.g("sw-done",{}),...ls.g(ckey(u),{})};
  setDone(merged);ls.s(ckey(u),merged);
  if(Object.keys(merged).length!==Object.keys(remote).length)await setDoc(doc(db,"users",u.uid),{done:merged,email:u.email,updatedAt:Date.now()});
  ls.s("sw-done",{});setErr("")}
 catch(e){setErr("Could not load your saved progress ("+(e.code||e.message)+"). Showing local data.");setDone(ls.g(ckey(u),{}))}
 setBusy(false)})},[]);
const login=async()=>{if(!configured){setErr("Sign-in is not configured yet. Add your Firebase keys to .env (see README).");return}
 try{await signInWithPopup(auth,provider)}catch(e){if(e.code!=="auth/popup-closed-by-user")setErr("Sign-in failed: "+(e.code||e.message))}};
const logout=()=>{if(confirm("Sign out of "+user.email+"?"))signOut(auth)};
const tog=id=>{const n={...done};n[id]?delete n[id]:n[id]=1;setDone(n);ls.s(ckey(user),n);
 if(user){setBusy(true);setDoc(doc(db,"users",user.uid),{done:n,email:user.email,updatedAt:Date.now()}).then(()=>setErr("")).catch(e=>setErr("Save failed ("+(e.code||e.message)+"). Your progress is kept on this device.")).finally(()=>setBusy(false))}};
return html`<${React.Fragment}><${Nav} r=${r} th=${th} tt=${()=>setTh(th==="dark"?"light":"dark")} user=${user} busy=${busy} login=${login} logout=${logout}/>
${err?html`<div class="wrap"><div class="note" role="alert">${err}</div></div>`:!user&&r!=="home"?html`<div class="wrap"><div class="note">Progress is saved on this device only. <a href="#" onClick=${e=>{e.preventDefault();login()}}>Sign in with Google</a> to keep it everywhere.</div></div>`:null}
${L[r]?html`<${ListPage} key=${r} c=${L[r]} done=${done} tog=${tog}/>`:SOON[r]?html`<${Soon} k=${r}/>`:html`<${Home} done=${done}/>`}
<footer><div class="wrap"><span>StalWart · Practice with intent.</span><span>Problems link to leetcode.com</span></div></footer><//>`}
createRoot(document.getElementById("root")).render(html`<${App}/>`);
