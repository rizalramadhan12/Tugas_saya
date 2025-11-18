const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const app = express();
const PORT = 3000;


const userRoutes = require('./routes/user.route');
const postRoutes = require('./routes/post.route');

app.use(cors());
app.use(express.json());

sequelize.sync()
    .then(() => console.log("MySQL db connected"))
    .catch(err => console.error("MySQL db connect failed:", err.message));


app.use('/users', userRoutes);
app.use('/posts', postRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
