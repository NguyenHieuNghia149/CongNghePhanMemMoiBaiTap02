const CRUDService = require('../services/CRUDService');

async function getHomePage(req, res) {
  try {
    const data = await CRUDService.getAllUser();
    return res.render('homepage.ejs', {
      data: JSON.stringify(data),
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send('Server error');
  }
}

function getAboutPage(req, res) {
  return res.render('test/about.ejs');
}

function getCRUD(req, res) {
  return res.render('crud.ejs');
}

async function getFindAllCrud(req, res) {
  const data = await CRUDService.getAllUser();
  console.log(data);
  return res.render('users/findAllUser.ejs', { datalist: data });
}

async function postCRUD(req, res) {
  const message = await CRUDService.createNewUser(req.body);
  console.log(message);
  return res.send('Post crud to server');
}

async function getEditCRUD(req, res) {
  const userId = req.query.id;
  if (userId) {
    const userData = await CRUDService.getUserInfoById(userId);
    return res.render('users/updateUser.ejs', { data: userData });
  }
  return res.send('không lấy được id');
}

async function putCRUD(req, res) {
  const data = req.body;
  const data1 = await CRUDService.updateUser(data);
  return res.render('users/findAllUser.ejs', { datalist: data1 });
}

async function deleteCRUD(req, res) {
  const id = req.query.id;
  if (id) {
    await CRUDService.deleteUserById(id);
    return res.send('Deleted!!!!!!!!!!!!!');
  }
  return res.send('Not find user');
}

module.exports = {
  getHomePage,
  getAboutPage,
  getCRUD,
  postCRUD,
  getFindAllCrud,
  getEditCRUD,
  putCRUD,
  deleteCRUD,
};


