const express = require('express');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

let posts = [
    {
        id: 1,
        title: '好吃美食分享',
        content: '在台北巷弄內意外發現一處隱藏版美食，真的是爆好吃的 !!!',
        author: 'Jason',
        date: new Date('2025-09-18')
    },
    {
        id: 2,
        title: '2025 動漫推薦',
        content: '以下是2025推薦的動漫，首先最推薦的一定是最近紅翻天的「鬼滅之刃」了 !!!',
        author: 'Tommy',
        date: new Date('2025-10-3')
    },
];

app.get('/', (req, res) => {
    res.render('index', {
        posts: posts,
        title: 'Naro 的部落格'
    });
});

app.get('/post/:id', (req, res) => {
    const post = posts.find(p => p.id === parseInt(req.params.id));

    if (post) {
        res.render('post', {
            post: post,
            title: post.title
        });
    } else {
        res.status(404).send('文章不存在');
    }
});

app.get('/new', (req, res) => {
    res.render('new', { title: '新增文章' });
});

app.post('/new', (req, res) => {
    const newPost = {
        id: posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1,
        title: req.body.title,
        content: req.body.content,
        author: req.body.author || '匿名',
        date: new Date()
    };

    posts.push(newPost);
    res.redirect('/');
});

app.post('/delete/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    posts = posts.filter(p => p.id !== postId);
    res.redirect('/');
});

app.listen(port, () => {
    console.log(`伺服器運行在 http://localhost:${port}`);
});