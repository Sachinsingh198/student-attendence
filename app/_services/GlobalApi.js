const { default: axios } = require("axios");

const GetAtllGrades = ()=> axios.get('/api/grade');

export default{
    GetAtllGrades
};