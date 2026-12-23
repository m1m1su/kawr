var kawr = (function () {
	var widgetFolder = document.currentScript.src.replace("widget.js", "");
	var widgetHTML = `
<style>
	@import url("https://fonts.googleapis.com/css2?family=Lato:wght@400;700&display=swap");
	@layer kawr {
		.kawr-banner{position:relative;width:100%;max-width:640px;height:130px;overflow:hidden;font-family:Lato,'Noto Sans',Helvetica,Corbel,sans-serif;background-color:var(--kawr-color,#f7f5f4);background-image:var(--kawr-pic);background-size:cover;background-position:center;container-type:inline-size;color:#1c2740}
		.kawr-canvas{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
		.kawr-avatar{position:absolute;left:30px;top:20px;width:90px;height:90px;object-fit:contain}
		.kawr-names{position:absolute;left:134px;top:50%;transform:translateY(-50%)}
		.kawr-nick{font-size:min(28px,calc(sqrt(127 * (100cqw - 140px) / 1px / var(--n)) * 1px));font-weight:700;line-height:1.15;overflow-wrap:anywhere}
		.kawr-user{display:block;margin-top:3px;color:inherit;opacity:.75;font-size:14px;line-height:18px;text-decoration:none}
		.kawr-user:hover{text-decoration:underline}
		.kawr-pills{position:absolute;right:12px;bottom:12px;display:flex}
		.kawr-pill{display:inline-flex;height:14px;margin-left:6px;border-radius:3px;overflow:hidden}
		.kawr-orange{background:#e8830c} .kawr-blue{background:#00b0de} .kawr-green{background:#14bf96}
		.kawr-btn{display:flex;align-items:center;justify-content:center;width:15px;height:14px;color:#fff;text-decoration:none}
		.kawr-orange svg{transform:scale(.85)}
		.kawr-prev{justify-content:flex-end} .kawr-next{justify-content:flex-start} .kawr-prev svg{transform-origin:right} .kawr-next svg{transform-origin:left}
		.kawr-search{width:14px;cursor:pointer}
		.kawr-info{width:14px;cursor:help}
		.kawr-input{width:0;height:14px;padding:0;border:0;outline:0;box-sizing:border-box;background:#fff;color:#0a2a66;font-family:inherit;font-size:10px;transition:width .15s}
		.kawr-blue:hover .kawr-input,.kawr-blue:focus-within .kawr-input{width:38px;padding:0 3px}
		.kawr-menu{display:none;position:absolute;right:0;bottom:100%;margin-bottom:2px;min-width:130px;background:#fff;border-radius:3px;box-shadow:0 1px 4px rgba(0,0,0,.3);max-height:102px;overflow-y:auto}
		.kawr-blue:focus-within~.kawr-menu:not(:empty),.kawr-menu:focus-within{display:block}
		.kawr-hit{display:block;padding:0 6px;color:#0a2a66;font-size:10px;line-height:17px;text-decoration:none;white-space:nowrap}
		.kawr-hit:hover{background:#e3eef7}
		.kawr-orange .kawr-btn:hover{background:#fff;color:#e8830c} .kawr-blue .kawr-btn:hover{background:#005a88} .kawr-green .kawr-btn:hover{background:#fff;color:#14bf96}
		.kawr-off .kawr-btn{background:#fff;color:#e8830c} .kawr-off .kawr-btn:hover{background:#e8830c;color:#fff}
	}
</style>
<div class="kawr-banner">
	<canvas class="kawr-canvas"></canvas>
	<img class="kawr-avatar" alt="">
	<div class="kawr-names">
		<div class="kawr-nick"></div>
		<a class="kawr-user" target="_blank"></a>
	</div>
	<div class="kawr-pills">
		<span class="kawr-pill kawr-blue">
			<input class="kawr-input">
			<span class="kawr-btn kawr-search" title="\u{1F50D}">
				<svg width="14" height="14" viewBox="-146 -146 270 270"><mask id="kawr-m1" maskUnits="userSpaceOnUse" x="-500" y="-500" width="1000" height="1000"><rect x="-500" y="-500" width="1000" height="1000" fill="#fff"/><ellipse cy="-12" rx="105" ry="65"/></mask><g transform="rotate(-40)" mask="url(#kawr-m1)" fill="currentColor"><ellipse rx="120" ry="85"/><polygon points="-10,0 10,0 50,400 -50,400"/></g></svg>
			</span>
		</span>
		<span class="kawr-pill kawr-orange">
			<a class="kawr-btn kawr-prev" title="prev" target="_blank">
				<svg width="9" height="10" viewBox="-1.9 6.49 19.84 22.2"><g transform="rotate(50.47 14.74 17.83)"><path fill="currentColor" d="M3.292 29.86c0 0-4.932-11.787 3.911-20.579 8.016-7.989 20.131-9.229 22.229-9.281 0 0 3.256 10.677-4.864 22.776-8.109 12.099-19.365 8.817-19.365 8.817s11.115-14.167 9.776-14.083c-0.932 0.057-6.765 6.473-11.687 12.353z"/></g></svg>
			</a>
			<a class="kawr-btn kawr-next" title="next" target="_blank">
				<svg width="9" height="10" viewBox="17.94 6.49 19.84 22.2"><g transform="rotate(50.47 14.74 17.83)"><path fill="currentColor" d="M3.292 29.86c0 0-4.932-11.787 3.911-20.579 8.016-7.989 20.131-9.229 22.229-9.281 0 0 3.256 10.677-4.864 22.776-8.109 12.099-19.365 8.817-19.365 8.817s11.115-14.167 9.776-14.083c-0.932 0.057-6.765 6.473-11.687 12.353z"/></g></svg>
			</a>
		</span>
		<span class="kawr-pill kawr-green">
			<span class="kawr-btn kawr-info">
				<svg width="14" height="14" viewBox="-112 -112 224 224"><mask id="kawr-m2" maskUnits="userSpaceOnUse" x="-500" y="-500" width="1000" height="1000"><rect x="-500" y="-500" width="1000" height="1000" fill="#fff"/><ellipse cy="-12" rx="105" ry="65"/></mask><g transform="rotate(-40)" fill="currentColor"><ellipse rx="120" ry="85" mask="url(#kawr-m2)"/><polygon points="-10,0 10,0 20,60 -20,60"/><circle r="10"/></g><circle cx="-20" cy="-25" r="10" fill="currentColor"/></svg>
			</span>
		</span>
		<div class="kawr-menu"></div>
	</div>
</div>`;
	function ringLink(id) {
		if (id[0] == "p") {
			return "https://www.khanacademy.org/python-program/x/" + id.slice(1);
		}
		return "https://www.khanacademy.org/cs/i/" + id;
	}
	function widgetBanner(where, you, debug) {
		you.kaid_ = String(you.kaid_ || you.kaid || "").replace(/^kaid_?/, "");
		var box = document.getElementById(where) || document.querySelector(where);
		box.innerHTML = widgetHTML;
		var banner = box.querySelector(".kawr-banner");
		var canvas = box.querySelector(".kawr-canvas");
		var avatar = box.querySelector(".kawr-avatar");
		var nick = box.querySelector(".kawr-nick");
		var user = box.querySelector(".kawr-user");
		var prev = box.querySelector(".kawr-prev");
		var next = box.querySelector(".kawr-next");
		var input = box.querySelector(".kawr-input");
		var search = box.querySelector(".kawr-search");
		var menu = box.querySelector(".kawr-menu");
		var list = window.kawrlist || [];
		var me = {};
		for (var m of list) {
			if (m.k == you.kaid_) {
				me = m;
			}
		}
		var note = "";
		if (!you.kaid_) {
			note = "put kaid# in kawr function";
		} else if (list.length == 0) {
			note = "unable to get list";
		} else if (!me.k) {
			note = "your KAID is unlisted atm";
		}
		if (window.bgpics && bgpics[you.bg]) {
			var bytes = Uint8Array.from(atob(bgpics[you.bg].d), c => c.charCodeAt(0));
			banner.style.color = "#fff";
			createImageBitmap(new Blob([bytes])).then(function (img) {
				canvas.width = img.width;
				canvas.height = img.height;
				canvas.getContext("2d").drawImage(img, 0, 0);
			});
		} else if (you.bg && CSS.supports("color", you.bg)) {
			banner.style.setProperty("--kawr-color", you.bg);
		} else if (you.bg) {
			banner.style.setProperty("--kawr-pic", 'url("' + you.bg + '")');
			banner.style.color = "#fff";
		}
		var av = you.av || "questionmark";
		var editor = "https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/";
		if (av.includes("/")) {
			avatar.src = av;
		} else if (av.startsWith("cute-")) {
			avatar.src = editor + "cute/" + av.slice(5) + ".png";
		} else if (av.startsWith("creature-")) {
			avatar.src = editor + "creatures/" + av.slice(9) + ".png";
		} else if (av.startsWith("ohnoes-")) {
			avatar.src = "https://cdn.kastatic.org/images/" + av + ".png";
		} else {
			avatar.src = "https://cdn.kastatic.org/images/avatars/svg/" + av + ".svg";
			avatar.onerror = function () {
				avatar.onerror = null;
				avatar.src = editor + "avatars/" + av + ".png";
			};
		}
		var username = you.u ?? me.u;
		if (you.kaid_ && username) {
			user.textContent = "@" + username;
			user.href = "https://www.khanacademy.org/profile/kaid_" + you.kaid_ + "/";
		}
		var name = you.n ?? me.n;
		if (!name && user.textContent == "") {
			name = note;
		}
		if (name) {
			nick.textContent = name;
			nick.style.setProperty("--n", name.length);
		}
		var ring = list.map(m => m.i).join(" ").split(" ");
		var mine = (me.i || "").split(" ");
		var here = mine.includes(String(you.i)) ? [String(you.i)] : mine;
		var after = ring.indexOf(here.at(-1)) + 1;
		var before = ring.indexOf(here[0]) - 1;
		if (after >= ring.length) {
			after = 0;
		}
		if (before < 0) {
			before = ring.length - 1;
		}
		next.href = ringLink(ring[after]);
		prev.href = ringLink(ring[before]);
		if (note) {
			box.querySelector(".kawr-orange").className += " kawr-off";
		}
		input.oninput = function () {
			menu.innerHTML = "";
			var typed = input.value.trim().toLowerCase().replace(/^kaid_?(?=\d)/, "");
			for (var m of list) {
				var words = [m.k, m.u, m.n].join(" ").toLowerCase();
				if (typed && words.includes(typed)) {
					var pages = m.i.split(" ");
					for (var page = 0; page < pages.length; page++) {
						var hit = document.createElement("a");
						hit.className = "kawr-hit";
						hit.textContent = m.n || m.k;
						if (m.u) {
							hit.textContent += " @" + m.u;
						}
						if (page > 0) {
							hit.textContent += " " + (page + 1);
						}
						hit.href = ringLink(pages[page]);
						hit.target = "_blank";
						menu.appendChild(hit);
					}
				}
			}
		};
		input.onfocus = input.oninput;
		search.onmousedown = function (e) {
			e.preventDefault();
		};
		search.onclick = function () {
			if (document.activeElement == input && menu.firstChild) {
				menu.firstChild.click();
			} else {
				input.focus();
			}
		};
		input.onkeydown = function (e) {
			if (e.key == "Enter") {
				search.click();
			}
		};
		if (debug) {
			var lines = "";
			for (var key in me) {
				lines += key + ": " + me[key] + "\n";
			}
			box.querySelector(".kawr-info").title = note || lines;
		} else {
			box.querySelector(".kawr-green").remove();
		}
	}
	function widgetDepLoad(file, then) {
		var script = document.createElement("script");
		script.src = widgetFolder + file;
		if (file == "members.js") {
			script.src += "?" + Date.now();
		}
		script.onload = script.onerror = then;
		document.head.appendChild(script);
	}
	function kawr(where, you, debug) {
		widgetDepLoad("members.js", function () {
			widgetDepLoad("backgrounds.js", function () {
				widgetBanner(where, you, debug);
			});
		});
	}
	return kawr;
})();
