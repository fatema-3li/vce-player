import {introductionArabic} from './introduction-arabic.js?v=introduction-native-fix-20261124';
import {agileArabic1} from './agile-arabic-1.js?v=arabic-exams-20261205';
import {agileArabic2} from './agile-arabic-2.js?v=arabic-exams-20261205';
import {agileArabic3} from './agile-arabic-3.js?v=arabic-exams-20261205';
import {agileArabic4} from './agile-arabic-4.js?v=arabic-exams-20261205';
import {agileArabic5} from './agile-arabic-5.js?v=arabic-exams-20261205';
import {agileArabic6} from './agile-arabic-6.js?v=arabic-exams-20261205';
import {agileArabic7} from './agile-arabic-7.js?v=arabic-exams-20261205';
import {agileArabic8} from './agile-arabic-8.js?v=arabic-exams-20261205';
import {scopeArabic1} from './scope-arabic-1.js?v=arabic-exams-20261205';
import {scopeArabic2} from './scope-arabic-2.js?v=arabic-exams-20261205';
import {scopeArabic3} from './scope-arabic-3.js?v=arabic-exams-20261205';
import {scopeArabic4} from './scope-arabic-4.js?v=arabic-exams-20261205';
import {scopeArabic5} from './scope-arabic-5.js?v=arabic-exams-20261205';
import {scopeArabic6} from './scope-arabic-6.js?v=arabic-exams-20261205';
import {scopeArabic7} from './scope-arabic-7.js?v=arabic-exams-20261205';
import {scopeArabic8} from './scope-arabic-8.js?v=arabic-exams-20261205';
import {scheduleArabic1} from './schedule-arabic-1.js?v=arabic-exams-20261205';
import {scheduleArabic2} from './schedule-arabic-2.js?v=arabic-exams-20261205';
import {scheduleArabic3} from './schedule-arabic-3.js?v=arabic-exams-20261205';
import {scheduleArabic4} from './schedule-arabic-4.js?v=arabic-exams-20261205';
import {scheduleArabic5} from './schedule-arabic-5.js?v=arabic-exams-20261205';
import {scheduleArabic6} from './schedule-arabic-6.js?v=arabic-exams-20261205';
import {scheduleArabic7} from './schedule-arabic-7.js?v=arabic-exams-20261205';
import {scheduleArabic8} from './schedule-arabic-8.js?v=arabic-exams-20261205';

const catalogues = [
 ...introductionArabic,
 ...agileArabic1,
 ...agileArabic2,
 ...agileArabic3,
 ...agileArabic4,
 ...agileArabic5,
 ...agileArabic6,
 ...agileArabic7,
 ...agileArabic8,
 ...scopeArabic1,
 ...scopeArabic2,
 ...scopeArabic3,
 ...scopeArabic4,
 ...scopeArabic5,
 ...scopeArabic6,
 ...scopeArabic7,
 ...scopeArabic8,
 ...scheduleArabic1,
 ...scheduleArabic2,
 ...scheduleArabic3,
 ...scheduleArabic4,
 ...scheduleArabic5,
 ...scheduleArabic6,
 ...scheduleArabic7,
 ...scheduleArabic8
];
const questionKey = (id,promptHash) => JSON.stringify([id,promptHash]);
const questions = new Map(catalogues.map(q=>[questionKey(q.id,q.promptHash),q]));

// Require the original prompt and field fingerprints: never guess by question order.
export function bundledTranslation(questionId,promptHash,field,sourceHash,index) {
 const question=questions.get(questionKey(questionId,promptHash));
 if (!question) return undefined;
 const entry=question.fields[field];
 return entry?.sourceHash===sourceHash ? entry.ar[index] : undefined;
}
