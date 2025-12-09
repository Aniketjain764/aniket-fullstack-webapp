
const { pool: db } = require('../config/db');

exports.getAllProjects = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM projects ORDER BY created_at DESC');
        res.render('admin/projects_list', { projects: rows, title: 'Manage Projects' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.getAddProject = (req, res) => {
    res.render('admin/project_add', { title: 'Add Project' });
};

exports.createProject = async (req, res) => {
    const { title, description, image_url, link } = req.body;
    try {
        await db.query('INSERT INTO projects (title, description, image_url, link) VALUES (?, ?, ?, ?)', [title, description, image_url, link]);
        res.redirect('/admin/projects');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error adding project');
    }
};

exports.deleteProject = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM projects WHERE id = ?', [id]);
        res.redirect('/admin/projects');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error deleting project');
    }
};
