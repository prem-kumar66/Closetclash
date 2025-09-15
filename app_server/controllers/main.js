/* GET homepage */
 const index = (req, res) => {
  res.render('index', { title: 'closet-clash' });
 };
  module.exports = {
  index
 };
