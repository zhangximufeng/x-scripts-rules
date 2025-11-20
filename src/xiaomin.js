// @ts-check
const answerMap = {
  Y: '对',
  N: '错',
  0: 'A',
  1: 'B',
  2: 'C',
  3: 'D',
  4: 'E',
  5: 'F',
  6: 'G',
  7: 'H',
  8: 'I',
  9: 'J',
  10: 'K',
  11: 'L',
};

const answerFn = (answer = '') => {
  let res = '';
  answer.split(',').map(a => {
    res += answerMap[a];
  });
  return res;
};

/**
 * 京东 cookie 自动获取上传至青龙面板
 * WAP登录： https://bean.m.jd.com/bean/signIndex.action
 */
module.exports = [
  {
    on: 'res-body',
    desc: '小敏考试',
    ruleId: 'startExam',
    url: 'https://sia.sinopec.com/tm/examController/startExam.do',
    method: 'post',
    handler({ resBody }) {
      if (!resBody) return;
      const { responseCode, responseData } = resBody;
      if (responseCode == '200') {
        const partitionsJSON = JSON.parse(responseData.partitions);
        partitionsJSON.partitions.map(q => {
          q.questions.map(qu => {
            qu.stem += '   [' + answerFn(qu.answer) + ']  ';
          });
        });
        resBody.responseData.partitions = JSON.stringify(partitionsJSON);
      }
      console.log(resBody);

      return { body: resBody };
    },
  },
  {
    on: 'res-body',
    desc: '小敏考试-考试宝-模拟考试',
    ruleId: 'kaoshibao-mock-exam',
    url: 'https://api.yisouti.com/mockExam/getMockInfo',
    method: 'post',
    handler({ resBody }) {
      if (!resBody) return;
      const { code, data } = resBody;
      if (code == '200') {
         Object.values(data.questions_detail).map(q => {
         
            q.question += '   [' + q.answer + ']  ';
        
        });
      }
      console.log(resBody);

      return { body: resBody };
    },
  },
];
