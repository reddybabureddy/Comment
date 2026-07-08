const express = require('express');
const app = express();
const path = require('path');
const { randomUUID: uuid } = require('crypto');
const methodOverride = require('method-override');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'view'));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));


const mongoose = require("mongoose");

const Comment = require("./models/Comments");

// Show all comments
app.get('/comments', async (req, res) => {
    try {
        const comments = await Comment.find();
        res.render('index', { comments });
    } catch (err) {
        res.status(500).send("Error fetching comments");
    }
});

// Form to create a new comment
app.get('/comments/new', (req, res) => {
    res.render('new');
});

// Create a new comment
app.post('/comments/new', async (req, res) => {
    const { user, text } = req.body;
    try {
        await Comment.create({ user, text });
        res.redirect('/comments');
    } catch (err) {
        res.status(500).send("Error creating comment");
    }
});

// Show a single comment
app.get('/comments/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const comment = await Comment.findById(id);
        if (!comment) {
            return res.status(404).send('Comment not found');
        }
        res.render('show', { comment });
    } catch (err) {
        return res.status(404).send('Comment not found or invalid ID');
    }
});

// Like a comment
app.post('/comments/:id/like', async (req, res) => {
    const { id } = req.params;
    try {
        const comment = await Comment.findById(id);
        if (comment) {
            comment.likes = (comment.likes || 0) + 1;
            await comment.save();
        }
        res.redirect(req.get('referer') || '/comments');
    } catch (err) {
        res.redirect('/comments');
    }
});

app.get('/comments/:id/edit', async (req, res) => {
    const { id } = req.params;
    try {
        const comment = await Comment.findById(id);
        if (!comment) {
            return res.status(404).send('Comment not found');
        }
        res.render('edit', { comment });
    } catch (err) {
        return res.status(404).send('Comment not found or invalid ID');
    }
});

app.patch("/comments/:id", async (req, res) => {
    const { id } = req.params;
    const { user, text } = req.body;
    try {
        const comment = await Comment.findByIdAndUpdate(id, { user, text }, { new: true });
        if (!comment) {
            return res.status(404).send("Comment not found");
        }
        res.redirect("/comments");
    } catch (err) {
        return res.status(500).send("Error updating comment");
    }
});

// Delete a comment
app.delete("/comments/:id", async (req, res) => {
    const { id } = req.params;
    try {
        await Comment.findByIdAndDelete(id);
        res.redirect("/comments");
    } catch (err) {
        return res.status(500).send("Error deleting comment");
    }
});

// Root route to dashboard
app.get('/', (req, res) => {
    res.render('dash');
});
mongoose.connect("mongodb://localhost:27017/commentlpu").then(() => {
    console.log("Db connectes..");
})
    .catch(error => {
        console.log("Error")
    });

app.listen(4500, () => {
    console.log('Server is running at port 4500');
});