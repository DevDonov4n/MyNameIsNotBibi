# Meu nome não é Bibi (Next.js)

Rodar:

    npm install
    npm run dev

Abra http://localhost:3000

O vídeo fica em `public/scrub.mp4` (já otimizado: todo frame é keyframe, para a rolagem não engasgar).
Para usar outro vídeo, reencode assim:

    ffmpeg -i original.mp4 -an -vf scale=854:-2 -c:v libx264 -g 1 -crf 30 -pix_fmt yuv420p -movflags +faststart public/scrub.mp4

Deploy: `npm run build` e `npm start`, ou suba o repositório na Vercel.
