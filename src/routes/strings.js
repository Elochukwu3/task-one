import StringsController from '../controllers/stringsController.js';
import { StringService } from '../services/stringService.js';
import stringModel from '../../model/stringModel.js';


const stringService = new StringService(stringModel);
const stringsController = new StringsController(stringService);

export function setRoutes(app) {
    app.get('/strings/filter-by-natural-language', stringsController.filterByNaturalLanguage.bind(stringsController));
    app.post('/strings', stringsController.createString.bind(stringsController));
    app.get('/strings/:string_value', stringsController.getString.bind(stringsController));
    app.get('/strings', stringsController.getAllStrings.bind(stringsController));
    app.delete('/strings/:string_value', stringsController.deleteString.bind(stringsController));
}