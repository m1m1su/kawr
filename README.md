# Khan Academy Web Ring 
KAWR: Exclusive webring for Khan Academy Computer Programming

<figure><img src="https://github.com/m1m1su/kawr/blob/main/screenyofwidget.png" alt="screenshot of the widget"><figcaption> ^ The webring's widget within Khan Academy page</figcaption></figure>

### Table of contents:
- [Ways to join](#ways-to-join)
- [Documentation](#documentation)
- [Credits](#credits-to)

## What this is

It is a tool to help keep members of the Khan Academy (KA) computer programming Community to stay connected to their buds and help others more easily stay up-to-date on what's happening ON Khan Academy. 

## How it works 

You add the KAWR widget to a KA webpage that you would consider a homepage for your profile. The widget provides your webpage with arrows and a search feature that allows anyone visiting your webpage to easily jump from your webpage to the next KAWR member's KA webpage.

After you add the widget, you can leave updates on your homepage and people from the community will likely come across it as they browse the webring!

### What does it mean to be a member?

A member of the KAWR is someone who is listed in the `members.js`. It allows other KAWR members' homepages to link to your KAWR homepage on Khan Academy.

### How do you become a member?

See [this](#ways-to-join).

### What if I want to have a KAWR project on Khan Academy that isn't a webpage (for example, a p.js or Python program)?

Although you can only add the widget to a webpage, you *can* still be a part of the KAWR even if you don't want to use a webpage as your homepage.  Please be kind to place another member's KAWR link manually somewhere conspicuous in you code. It is slightly inconvenient for anyone browsing the webring; if you need any help understanding this, just contact me, either here on GitHub or on my Khan Academy.

## Ways to join
- Comment the program(s) you would like added to me on [my Khan Academy profile](https://khanacademy.org/profile/x7f) (closed by January 7th, 27)
- Put the [widget]() into a [new webpage](https://khanacademy.org/cs/new/webpage) program and save (create a recent program with it) (closed by same date ^)
- Submit a pull request to this repo adding your line to members.js (documentation for that to come, but it isn't too hard to figure out, please use unicode escapes)
Note: feel free to submit a pull request to edit your entry/entries after you have been inducted!

<br>

## Documentation
```js
kawr(element, {object}, debug);
```
### element 
&emsp;Can be an id or class name (the first element with that class name [querySelector])
### {object}
&emsp;See [valid object properties](#valid-object-keys-and-their-values)
### debug (optional)
&emsp;true or false, displays your kaid's associated data stored in the members' list  
<br>
### Valid object keys and their values:
```
kaid_ or kaid  your kaid, in quotes *required (you can get this from the back of your link when you navigate to your projects under your KA profile. You should see a link in the top like khanacademy.org/profile/kaid_[here is where your kaid will be]/projects)
i              program id, in quotes (append p in front of the number if your program is a python program) *required if you have more than 1 program listed (find the id on the back of the url of the page that you are on)
u              your username
n              your nickname
bg             blue green magenta photon-one photon-two cosmos, any CSS color, or a picture address from Khan Academy
av             one of the names below, or any picture address from Khan Academy
```
### Here are the valid avatar url shorthands for the av field:
```
cs-ohnoes creature-OhNoes creature-OhNoes-Happy creature-OhNoes-Hmm ohnoes-happy ohnoes-concerned
cs-winston cs-winston-baby creature-Winston creature-BabyWinston
cs-hopper-happy cs-hopper-cool cs-hopper-jumping creature-Hopper-Happy creature-Hopper-Cool creature-Hopper-Jumping
leaf-green leaf-blue leaf-grey leaf-red leaf-orange leaf-yellow
blobby-green blobby-blue blobby-yellow blobby-purple
area-52-green area-52-blue area-52-yellow area-52-purple
scuttlebug-green scuttlebug-blue scuttlebug-yellow scuttlebug-purple
boggle-green boggle-blue boggle-yellow boggle-purple
sneak-peak-green sneak-peak-blue sneak-peak-yellow sneak-peak-purple
cacteye-green cacteye-blue cacteye-yellow cacteye-purple
eggleston-green eggleston-blue eggleston-yellow eggleston-orange
stelly-green stelly-blue stelly-yellow stelly-orange
leafers-seed leafers-seedling leafers-sapling leafers-tree leafers-ultimate
piceratops-seed piceratops-seedling piceratops-sapling piceratops-tree piceratops-ultimate
duskpin-seed duskpin-seedling duskpin-sapling duskpin-tree duskpin-ultimate
primosaur-seed primosaur-seedling primosaur-sapling primosaur-tree primosaur-ultimate
starky-seed starky-seedling starky-sapling starky-tree starky-ultimate
aqualine-seed aqualine-seedling aqualine-sapling aqualine-tree aqualine-ultimate
spunky-sam spunky-sam-green spunky-sam-orange spunky-sam-red
marcimus marcimus-orange marcimus-purple marcimus-red
mr-pink mr-pink-green mr-pink-orange mr-pink-blue
mr-pants mr-pants-green mr-pants-orange mr-pants-pink mr-pants-purple mr-pants-with-hat
purple-pi purple-pi-pink purple-pi-teal
old-spice-man old-spice-man-blue
orange-juice-squid
robot_female_1 robot_female_2 robot_female_3 robot_male_1 robot_male_2 robot_male_3
toothy
avatar-team
questionmark
cute-CharacterBoy cute-CharacterCatGirl cute-CharacterHornGirl cute-CharacterPinkGirl cute-CharacterPrincessGirl cute-EnemyBug
```
### Little starter to copy from:
HTML:
```HTML
<script src="https://cdn.jsdelivr.net/gh/m1m1su/kawr@main/widget.js"></script>
<div id="webr"></div>
```
JS:
```js
kawr("webr", { kaid_: "", i: "", u: "", n: "", av: "", bg: "" }, true);
```
^ put this part inside of a `<script>` tag
### Completed example (js part only):
```js
kawr("hihihihih", { kaid_: "350912228839372886095743", i: "5904571125579776", u: "x7f", n: "mimisuke", av: "cute-CharacterCatGirl", bg: "cosmos" }, true);
```
### Note:
  It is possible to customize the widget using css in a style tag on your page as long as you accurately reference the names of the widget's classes <br>
  It is also possible enter a kaid into the object with "kaid_" still appended to the front, such as `{kaid_: "kaid_350912228839372886095743"}`<br>
  If you are not listed in the list yet or you have not entered your kaid correctly the arrows will normally appear like this <img src="https://github.com/m1m1su/kawr/blob/main/unlisted.png" width="30"><br>
  If you are listed and your kaid is right, it will display like this <img src="https://github.com/m1m1su/kawr/blob/main/listed.png" width="30">

## Credits to: 
- The Khan Academy Computer Programming community; to the platform and amazing people that got me, at the so very least, thus far with programming
- MDN web docs
- [KhanAcademy.org](https://khanacademy.org) Avatars and backgrounds, certain stylistic choices, old profile page code and colors.
- !!AI disclosure and credit!! nickname font formula (manages the size of text so that it fits in the window), avatar url path shortcutting, converting backgrounds to b64, code formatting, minor writing when rewriting some of my logic exclusively for error removal
  
  
  
  
  

