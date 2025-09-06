const { LoginStart, LoginVerify } = require('./controllers/authentication/login');
const { Logout } = require('./controllers/authentication/logout');
const { ForgetPassword, ResetPassword } = require('./controllers/authentication/password'); 
const { Register } = require('./controllers/authentication/register');
const { GetAllCategories, DeleteCategory, CreateCategory } = require('./controllers/category');
const { Home } = require('./controllers/home');
const { GetAllNotes, GetNoteById, AddNote, UpdateNoteWithOneThing, UpdateNote, DeleteNote } = require('./controllers/notes');
const { GetProfile, ChangePassword, ChangeLSName, EnableOtp } = require('./controllers/profile');
const { app } = require('./index');
const { getCurrentUser } = require('./utiles/auth'); 


app.get('/home', (req, res) => res.render('home'));
app.get('/', Home);

app.get('/auth/register', (req, res) => res.render('auth/register'));
app.get('/auth/login/start', (req, res) => res.render('auth/login_start'));
app.get('/auth/login/verify', (req, res) => res.render('auth/login_verify'));
app.get('/auth/logout', (req, res) => res.render('auth/logout'));
app.get('/auth/forget-password', (req, res) => res.render('auth/forgetPassword'));
app.get('/auth/reset-password', (req, res) => res.render('auth/resetPassword')); 


app.post('/auth/register', Register);
app.post('/auth/login/start', LoginStart);
app.post('/auth/login/verify', LoginVerify);
app.post('/auth/forgot-password', ForgetPassword); 
app.post('/auth/reset-password', ResetPassword);   
app.delete('/auth/logout', Logout);

app.get('/categories', (req, res) => res.render('categories/cats'));


async function authMiddleware(req, res, next) {
    const current = await getCurrentUser(req, res);
    if (!current) return; // لو مش متحقق يوقف
    req.currentUser = current; // نخزن اليوزر الحالي في req
    next();
}


app.get('/api/categories', authMiddleware, GetAllCategories);


app.post('/api/categories', authMiddleware, CreateCategory);


app.delete('/api/categories/:id', authMiddleware, DeleteCategory);

app.get('/notes', (req, res) => res.render('notes/allnotes'));


app.get('/api/notes', GetAllNotes);
app.get('/api/notes/:id', GetNoteById);
app.post('/notes', AddNote);
app.put('/notes/:id', UpdateNote);
app.patch('/notes/:id', UpdateNoteWithOneThing);
app.delete('/notes/:id', DeleteNote);


app.get('/profile', (req, res) => res.render('profile/profile'));

app.get('/api/profile', GetProfile);
app.post('/profile/change-password', ChangePassword);
app.post('/profile/change-first-last-name', ChangeLSName);
app.post('/profile/enable-otp', EnableOtp);