# Arkhe Devlog

## 2026-11-30: Session 1

**Workflow set up**
1.added CLAUDE.md with my project rules and tech stack. 

2.learned the professional Git loop: create branch -> commit ->pusblish/sync -> pull request on Github -> pull on VS, with one branch and PR per card (my project steps) and clear commit messages. 

3.for my understanding, after each card, I asked Claude to make me a lesson notes on important knowleges, shortcut, code language, github etc. so i can keep learning and practicing while keeping some good notes. 

**Built & Learned:** 
Today, November 30, I've worked on the resources and learned about some Java essentials for me to be able to understand what Claude will suggest. I've practiced writting the code and also Claude, in parallel to writting the code and learning Java at the same time, Claude would ask me "why" on things I'm learning to practice in a pro-active way my learning. We went throught objects, arrays, positions counter from 0, .lenght, and consol.log. I also practised a bit on practice.js and run with node. 

I've also made my first resource list through App.jsx  fro the page's build, using .map to turn each resource into a list item and .filter to show only design resources. 

I've made my first component too hehe ! This is where I practised some React basics. example, the Header in src/components, which gets its ttitle and subtile (Arkhe , The very Source of Everything) through props. This was a refactor, so same page but better code. 

Annnd finaly, throught working on the components of the page, every resoure now shows as a styled card. (well not really styled yet...it's kind of ugly tbh lol, but we will get to it, don't worry) Passed the whole thing as a prompt and through it wrote my first ever CSS (wouhou). 

**Problem I solved:** 
1.CLAUDE.md "deisappeared" on main but it's just because it was still on its branch, and I didn't merge + pull lol 

2.No pull request appeared -> App.jsx wasn't saved , I forgot to Ctrl + S, so nothing committed

3.When I runned Npm run dev on my terminal on VS and followed the link to my local host, it was blank. the app crashed, and I learned that I can read errors directly on the local host with F12 -> console. the problem was because I had too many terminals running at the same time. (error code : found another Vite dev process) Had to kill all terminal. (rip D: )

**Next:** 
I will finish DEVLOG.md, my current card, and continue with 