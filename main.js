let stage, canvas, context, sphere, width, height, scene, camera, renderer, element, controls,
    loaded = -1, images = [], imglen, arrows = [],　fixedposi = [], cur, mwidth, mheight, floor, hrate,
    callbackdraw, callbackrender, mypro, prospa, stsvg, minibutton, mapz = 0.8, mapas = 0.65,
    target_meta, hidden = -1, spot = -1;

//座標

const posi = [
    [57.8,21.6,1], //0
    [66.9,21.6,1],
    [77.5,21.6,1],
    [77.5,31.7,1],
    [66.9,31.7,1],
    [57.8,31.7,1], //5
    [42.3,31.7,1],
    [24.2,31.7,1],
    [7.4,31.7,1],
    [7.4,48.6,1],
    [7.4,74.1,1], //10
    [7.4,88.4,1],
    [24.4,88.4,1],
    [42.3,88.4,1],
    [67,88.4,1],
    [77.5,88.4,1], //15
    [77.5,74,1],
    [77.5,48.6,1],
    [42.3,48.6,1],
    [42.3,74.1,1],
// ↑__ ここまで東校舎2F
    [77.5,21.6,0], //20
    [66.9,21.6,0],
    [57.8,21.6,0],
    [57.8,31.7,0],
    [66.9,31.7,0],
    [66.9,26.5,0], //25
    [77.5,31.7,0],
    [42.3,31.7,0],
    [24.2,31.7,0],
    [7.4,31.7,0],
    [7.4,48.6,0], //30
    [7.4,74.1,0],
    [7.4,88.3,0],
    [20.2,88.3,0],
    [42.3,88.3,0],
    [42.3,74.1,0], //35
    [42.3,48.9,0],
    [61.7,88.3,0],
    [77.5,88.3,0],
// ↑__ ここまで東校舎1F
    [74.0,123.6,0],
    [68,123.6,0], //40
    [68,138.2,0],
    [87.4,138.2,0],
    [87.4,152.9,0],
    [87.4,164.9,0],
    [82.6,171.8,0], //45
    [82.6,186.5,0],
    [61.3,171.8,0],
    [42.9,171.8,0],
    [47.6,138.2,0],
    [32.3,138.2,0], //50
    [32.3,118.7,0],
    [12.6,138.2,0],
    [12.6,148,0],
    [12.6,160.6,0],
    [12.6,151.5,1], //55
    [12.6,155.1,1],
    [12.6,159.1,1],
    [77.1,152.9,0],
    [41.2,186.5,0],
    [47.6,124.9,1], //60
    [82.2,96.8,1],  //bridge
    [82.5,101.7,0], //bridge
    [68,118.1,0],
    [61.3,186.5,0],
// ↑__ ここまで西校舎
    [88.1,21.6,-1], //0 //65
    [46.7,34.7,-1],
    [11.8,34.7,-1],
    [10.6,91.4,-1],
    [45.5,91.4,-1],
    [80.7,91.4,-1], //5 //70
    [72.4,118.1,-1],
    [27.1,116.2,-1],
    [6.6,151.2,-1],
    [150,115.5,-1]
// ↑__ ここまで踊り場
];

const dummy = 10;
const num = posi.length-dummy;

//二点間の線記入

const connect = [
    [0,1],
    [1,2],
    [2,num],
    [2,3],
    [3,4],
    [4,5],
    [5,0],
    [5,6],
    [6,num+1],
    [6,7],
    [7,8],
    [8,num+2],
    [8,9],
    [9,10],
    [10,11],
    [11,num+3],
    [11,12],
    [12,13],
    [13,num+4],
    [13,19],
    [19,18],
    [18,6],
    [13,14],
    [14,61],
    [14,15],
    [15,num+5],
    [15,16],
    [16,17],
    [17,3],
    [num,20],
    [20,21],
    [21,22],
    [22,23],
    [23,24],
    [24,26],
    [26,20],
    [20,25],
    [21,25],
    [22,25],
    [23,25],
    [24,25],
    [26,25],
    [23,27],
    [num+1,27],
    [27,28],
    [28,29],
    [29,30],
    [29,num+2],
    [30,31],
    [31,32],
    [32,num+3],
    [32,33],
    [33,34],
    [34,num+4],
    [34,35],
    [35,36],
    [36,27],
    [34,37],
    [37,38],
    [38,num+5],
    [39,40],
    [39,74],
    [40,63],
    [63,num+6],
    [num+6,60],
    [40,41],
    [41,42],
    [41,58],
    [42,43],
    [43,44],
    [44,45],
    [45,46],
    [45,47],
    [47,48],
    [47,64],
    [46,64],
    [48,59],
    [41,49],
    [49,50],
    [50,51],
    [51,num+7],
    [num+7,60],
    [50,52],
    [52,53],
    [53,54],
    [53,num+8],
    [num+8,56],
    [56,55],
    [56,57],
    [61,62],
    [62,74],
    [64,59]
];

//頂点ごとに整理

let map = new Array(posi.length);
for (let i = 0; i < posi.length; ++i) map[i] = new Array();
connect.forEach((val) => {
    map[val[0]].push(val[1]);
    map[val[1]].push(val[0]);
});

//階で整理

let layer = [ 
    [ [],[]    ],
    [ [],[],[] ]
];

for(let i=0; i<posi.length; ++i){
    let j = 0;
    if(posi[i][2] == -1) continue;
    if(posi[i][1] > 100) j++;
    layer[j][posi[i][2]].push([ posi[i][0],posi[i][1],i ]);
}

//homeのmap(svg)と赤点

this.addEventListener("load", ()=>{
    $.when(
        //Map_E1
        $.ajax({
            type: 'get',
            url: './images/Koyo-East-text-1.svg', //ここにパスを入れる（環境に合わせて変更）
        }).done(function(data) {
            if(data instanceof XMLDocument) data = $(data).find("svg");
            $("#Map_E1").prepend(data);
        }),
        // Map_E2
        $.ajax({
            type: 'get',
            url: './images/Koyo-East-text-2.svg' //ここにパスを入れる（環境に合わせて変更）
        }).done(function(data) {
            if(data instanceof XMLDocument) data = $(data).find("svg");
            $("#Map_E2").prepend(data);
        }),
        // Map_west
        $.ajax({
            type: 'get',
            url: './images/Koyo-West-text-1.svg' //ここにパスを入れる（環境に合わせて変更）
        }).done(function(data) {
            if(data instanceof XMLDocument) data = $(data).find("svg");
            $("#Map_E3").prepend(data);
        })
    ).done(() => {
        for(let i=0; i<3; ++i){
            stsvg = document.getElementById(`svg${i}`);
            let minus = 0;
            if(i == 2) minus += 100;
            layer[Math.round(0.4*i)][i%2].forEach((val) => {
                stsvg.insertAdjacentHTML("beforeend",`<rect x="${1500-15*(val[1]-minus)-16}" y="${10*(val[0]-1.6)}" width="32" height="32"
                fill="rgb(192,226,247)" onclick="show(${val[2]})"/>`);
            });
        }
    });
});

//streetview開始

function show(src) {
    if (loaded == 1) return;
    loaded *= -1;

    target_meta = document.querySelector("meta[name='viewport']");
    target_meta.setAttribute("content", 'width=device-width,initial-scale=1.0,minimum-scale=1.0,maximum-scale=1.0,user-scalable=no');
    document.body.insertAdjacentHTML("afterbegin","<div id='stage'></div>");
    stage = document.getElementById("stage");
    stage.style.backgroundImage = `url(images/image${Math.floor(Math.random()*65)}.JPG)`;

    //画像読み込み
    const srcs = ["images/Koyo-East-text-1.png","images/Koyo-East-text-2.png","images/Koyo-West-text-1.png","images/Koyo-West-text-2.png","images/blue_arrow.png"];
    imglen = srcs.length;

    let cnt = 0;
    if(images.length != num+1+imglen){ //数注意!!

    //画像を読みこむときの処理

        stage.insertAdjacentHTML("afterbegin", `
            <progress id="mypro" value="0" max="100">0%</progress>
            <span style="position:absolute; bottom:9%; right:7%; text-shadow: 3px 3px 3px rgb(50,50,50); font-size:4vw; color:rgb(255,184,31);">
                Now&nbspLoading...<span id="prospa" style="margin-left: 7%;">0%</span>
            </span>
        `);

        mypro = document.getElementById("mypro"); prospa = document.getElementById("prospa");

      (async () => {
        let provec = [];

        function threeload(url,number){ 
            return new Promise((resolve)=>{
                const loader = new THREE.TextureLoader().load(url,(tex)=>{
                    images[number] = tex;
                    cnt++;
                    mypro.value = Math.floor(cnt/(num+1+imglen)*100);
                    prospa.innerText = Math.floor(cnt/(num+1+imglen)*100) + "%";
                    resolve();
                });
            });
        }

        function imgload(number){
            return new Promise((resolve)=>{
                let img = new Image();
                img.src = srcs[number];
                img.addEventListener("load", ()=>{
                    images[num+1+number] = img;
                    cnt++;
                    mypro.value = Math.floor(cnt/(num+1+imglen)*100);
                    prospa.innerText = Math.floor(cnt/(num+1+imglen)*100) + "%";
                    resolve();
                });
            });
        }

        async function wait(){
            await Promise.all(provec);
            provec = [];
        } 

        for(let i = 0; i < num; i++){
            provec.push(threeload("images/image"+String(i)+".JPG",i));
            /* if((i+1) % 5 == 0 || i+1 == num) */ await wait();
        }

        for (let i = 0; i < imglen; i++){
            provec.push(imgload(i));
            /* if((i+1) % 5 == 0 || i+1 == num) */ await wait();
        }

        provec.push(threeload("images/arrow.png",num));
        await wait();

    //読み込み終了時の処理
        mypro.remove(); prospa.parentNode.remove();


        init();
      })();
    } else init();

    //初期化

    function init() {
        width = stage.clientWidth;
        height = stage.clientHeight;
        scene = new THREE.Scene();

        // カメラの作成(視野角,アスペクト比,区間の開始距離,区間の終了距離)
        camera = new THREE.PerspectiveCamera(75, width / height, 0.5,9);
        camera.position.set(0.1, 0, 0);
        scene.add(camera);

        //球の作成
        const geometry = new THREE.SphereGeometry(8, 64, 64);
        geometry.scale(-1, 1, 1);
        const material = new THREE.MeshBasicMaterial({map: images[src]});

        sphere = new THREE.Mesh(geometry, material);
        sphere.name = undefined;
        scene.add(sphere);
        cur = src; 
        floor = posi[cur][2];

        //矢印の作成
        generateArrows(src);

        // レンダラーの作成
        renderer = new THREE.WebGLRenderer();
        renderer.setSize(width, height);
        renderer.setClearColor({color: 0x000000});
        element = renderer.domElement;
        element.style.width = "100%";
        element.style.height = "100%";

        setOrbitControls();
        stage.appendChild(element);
        render();

        target_meta.setAttribute("content", 'width=device-width,initial-scale=1.0,minimum-scale=1.0,maximum-scale=2.0,user-scalable=yes');
        document.body.insertAdjacentHTML("afterbegin",`
            <div id='menubar' style='top: 0;'>
                <div id='delb' onclick='del()'>
                    <div id='delbC'/></div>
                </div>

                <div id='menub' onclick='spotSerect()'>
                    <div class='menubS'></div>
                    <div class='menubS'></div>
                    <div class='menubS'></div>
                </div>

                <div id='changeb' onclick='hide_show()'>
                    <span id='btnS2' style="transform: rotateX(90deg);">非表示</span><span id='btnS1' style="transform: rotateX(00deg);">表示</span></div>
                </div>

                <div id='spotviewer' style='top: -21%;'>
                <div class="content"></div>
                <div class="content"></div>
                <div class="content"></div>
                <div class="content"></div>
                <div class="content"></div>
                <div class="content"></div>
                <div class="content"></div>
                <div class="content"></div>
                <div class="content"></div>
                <div class="content"></div>
            </div>

            <canvas id='minimap'></canvas>
        `);

        //minimapのcanvas
        canvas = document.getElementById("minimap");
        context = canvas.getContext('2d');

        mini_button(src);
        handleResize();
        draw();

        let check = false;
        element.addEventListener("touchend", (e) => {
            check = true;
            const x = e.changedTouches[0].pageX - stage.offsetLeft;
            const y = e.changedTouches[0].pageY - stage.offsetTop;
            click(x,y);
        }, false);

        element.addEventListener("click", (e) => {
            if (!check){
              const x = e.clientX - stage.offsetLeft;
              const y = e.clientY - stage.offsetTop;
              click(x,y);
            }
            else check = false;
        }, false);

        window.addEventListener("resize", handleResize, false);
    }
}

//クリック

function click(x,y) {
    const mouse = new THREE.Vector2();
    mouse.x = (x / width) * 2 - 1;
    mouse.y = -(y / height) * 2 + 1;

    const ray = new THREE.Raycaster;
    ray.setFromCamera(mouse, camera);
    const bump = ray.intersectObjects(scene.children);
    if (bump[0].object.name != undefined) {
        let clickobj = bump[0].object.name;

        //踊り場処理
        if(posi[Number(clickobj)][2] == -1){
            if(map[clickobj][0] != cur) clickobj = map[clickobj][0];
            else clickobj = map[clickobj][1];

            const theta = bump[0].object.rotation.y / Math.PI;
            if((0.25 <= theta && theta <= 0.75)||(1.25 <= theta && theta <= 1.75)) camera.position.x *= -1;
            else camera.position.z *= -1;
        }

        move(clickobj);
    }
}

//移動

function move(to){
    //画面変更・位置更新
    sphere.material.map = images[to];
    sphere.material.needsUpdate = true;
    cur = to;
    floor = posi[to][2];

    //矢印・minimap更新
    arrows.forEach((val) => {scene.remove(val);});
    generateArrows(to);
    cancelAnimationFrame(callbackdraw);
    draw();
    mini_button(to);
}

//minimap描画
//地図は1500*1000

function draw (){
    callbackdraw = requestAnimationFrame(draw);

    let ratex = posi[cur][1]*0.01, ratey = posi[cur][0]*0.01;
    let mapimg = images[num+1+floor+Math.floor(ratex)*2];

    ratex = Math.floor(ratex)+1 - ratex;

    context.fillStyle = `rgb(245,245,245)`;
    context.fillRect(0,0,mwidth,mheight);

    //1500*1000のうち(1000*mapz)*(1000*mapz)の枠の中で描画
    let wpix = 1000*mapz, hpix = 1000*mapz*mapas;
    let sx = Math.max(1500*ratex-wpix*0.5,0), sy = Math.max(1000*ratey-hpix*0.5,0);
    let sw = Math.min(1500*ratex-wpix*0.5,0)+1000*mapz, sh = (Math.min(1000*ratey-hpix*0.5,0)+1000*mapz)*mapas;
        sw -= Math.max(sx+sw-1500,0); sh -= Math.max(sy+sh-1000,0);
    let dx = Math.max(-(1500*ratex-wpix*0.5)*mwidth/wpix,0), dy = Math.max(-(1000*ratey-hpix*0.5)*mheight/hpix,0);
    let dw = sw*mwidth/wpix, dh = sh*mheight/hpix;

    context.drawImage(mapimg,sx,sy,sw,sh,dx,dy,dw,dh);
    const theta = posi_to_theta(camera.position.z, -camera.position.x);

    context.translate(mwidth*0.5,mheight*0.5); context.rotate(-theta);
    context.drawImage(images[num+imglen],0,0,128,128,-mwidth*0.17*mapas,-mheight*0.17,mwidth*0.34*mapas,mheight*0.34);
    context.rotate(theta); context.translate(-mwidth*0.5,-mheight*0.5);
}

//mininapの赤点描画

function mini_button(at){
    if(minibutton != undefined) minibutton.remove();
    let w_e = Math.floor(posi[cur][1]/100);
    let x = 150-1.5*(posi[cur][1]-w_e*100), y = posi[cur][0];

    document.body.insertAdjacentHTML("afterbegin",`<svg viewBox="0 0 ${100*mapz} ${100*mapz*mapas}" width="100%" height="100%" id="minibutton"></svg>`);
    minibutton = document.getElementById("minibutton");
    minibutton.style.width = `${height * hrate}px`; minibutton.style.height = `${height * hrate * mapas}px`;

    layer[w_e][floor].forEach((val) => {
        let x = 50*mapz + ((posi[cur][1]-w_e*100)-(val[1]-w_e*100))*1.5, y = 50*mapz*mapas + val[0]-posi[cur][0];
        //minibutton.insertAdjacentHTML("beforeend",`<circle id="mini${val[2]}" cx="${x}" cy="${y}" r="1.6" fill="rgb(${68},${170},${196})" onclick="move(${val[2]})"/>`);
        minibutton.insertAdjacentHTML("beforeend",`<rect id="mini${val[2]}" x="${x-1.6}" y="${y-1.6}" width="3.2" height="3.2"
         fill="rgb(192,226,247)" onclick="move(${val[2]})"/>`);
    });
    document.getElementById(`mini${at}`).remove();
}

//逆三角関数
function posi_to_theta(x,z){
    let rotate;
    x *= -1; z *= -1;
    if (z == 0) {
        if (x >= 0) rotate = Math.PI / 2;
        else rotate = Math.PI * 3 / 2;
    } else {
        rotate = Math.atan(x/z);
        if (rotate * x < 0 || (rotate == 0 && z < 0)) rotate += Math.PI;
        else rotate += Math.PI * 2;
    }
    return rotate;
}

//矢印生成

function generateArrows(src) {
    const geo = new THREE.BoxGeometry(0.5, 0, 0.5);
    const mate = new THREE.MeshBasicMaterial({ map: images[num], transparent: true });

    arrows = []; fixedposi = [];
    for (let i = 0; i < map[src].length; ++i) {
        let arrow = new THREE.Mesh(geo, mate);

        arrow.name = map[src][i];
        arrows.push(arrow);

        let xmove = posi[map[src][i]][0] - posi[src][0],
            zmove = posi[map[src][i]][1] - posi[src][1];

        //半径
        let r = 0.75
        fixedposi.push([xmove * Math.sqrt(r*r / (xmove * xmove + zmove * zmove)), zmove * Math.sqrt(r*r / (xmove * xmove + zmove * zmove))]);

        arrow.rotation.y = posi_to_theta(xmove,zmove);

        scene.add(arrow);
    }
}

//UI非表示

function hide_show(){
    if(hidden == -1){
        minimap.style.display = "none";
        minibutton.style.display = "none";
        arrows.forEach((val) => {scene.remove(val);});
        btnS1.style.transform = "rotateX(90deg)";
        btnS2.style.transform = "rotateX(0deg)";
        document.getElementById("menubar").style.top = "calc(-13vmin - 2px)";
        document.getElementById("spotviewer").style.top = "-21%";
        document.getElementById("menub").style.transform ="rotate(0deg)"
        document.getElementById("menubar").insertAdjacentHTML("afterbegin","<div id='showb' onclick='hide_show()'/>");
    } else {
        minimap.style.display = "block";
        minibutton.style.display = "block";
        arrows.forEach((val) => {scene.add(val);});
        btnS1.style.transform = "rotateX(0deg)";
        btnS2.style.transform = "rotateX(-90deg)";
        document.getElementById("menubar").style.top = "0";
        document.getElementById("showb").remove();
    }
    hidden *= -1;
}

// スポットセレクト
function spotSerect() {
    if(spot == -1){
        document.getElementById("spotviewer").style.top = "0";
        document.getElementById("menubar").style.top = "21%";
        document.getElementById("menub").style.transform ="rotate(-135deg)"
    } else {
        document.getElementById("spotviewer").style.top = "-21%";
        document.getElementById("menubar").style.top = "0";
        document.getElementById("menub").style.transform ="rotate(0deg)"
    }
    spot *= -1;
}

// minimap

// サイズ調整

function handleResize() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    //canvas更新
    if(width*1.6 >= height) hrate = 0.31;
    else hrate = 0.21;
    canvas.width = `${height * hrate}`; canvas.height = `${canvas.width * mapas}`;
    mwidth = canvas.width; mheight = canvas.height;

    minibutton.style.width = `${height * hrate}px`; minibutton.style.height = `${height * hrate * mapas}px`;

    //レンダラーサイズ変更
    renderer.setSize(width, height);
    //カメラアスペクト比変更
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
}

// マウスの視点操作

function setOrbitControls() {
    controls = new THREE.OrbitControls(camera, element);
    controls.target.set(0, 0, 0);
    //各種設定
    controls.enableDamping = true;
    controls.enableZoom = false;
    controls.enablePan = false;
    //ダンピング係数
    controls.dampingFactor = 0.15;
    // 視点の速さ
    controls.rotateSpeed = -0.06;
}

//描画

function render() {
    callbackrender = requestAnimationFrame(render);

    renderer.render(scene, camera);
    controls.update();
    let x = camera.position.x, z = camera.position.z;
    x *= -1; z *= -1;
    //矢印の移動
    for (let i = 0; i < arrows.length; ++i) arrows[i].position.set(15*x+fixedposi[i][0], -1.3, 15*z+fixedposi[i][1]);
}

//削除

function del() {
    if (loaded == -1) return;
    else {
        cancelAnimationFrame(callbackdraw);
        cancelAnimationFrame(callbackrender);
        arrows = [];
        stage.remove(); canvas.remove(); minibutton.remove();
        document.getElementById("delb").remove();
        document.getElementById("menub").remove();
        document.getElementById("menubar").remove();
        document.getElementById("spotviewer").remove();
        document.querySelector("meta[name='viewport']").setAttribute("content", 'width=device-width,initial-scale=1.0,minimum-scale=1.0,maximum-scale=2.5,user-scalable=yes');
        loaded *= -1;
    }
}