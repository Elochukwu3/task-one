export default class StringsController {
    constructor(stringService) {
        this.stringService = stringService;
    }

    async createString(req, res) {
        try {
            const stringValue = req.body.value;
            
            if (!stringValue) {
                return res.status(400).json({ error: 'Missing "value" field in request body' });
            }
            
            if (typeof stringValue !== 'string') {
                return res.status(422).json({ error: 'Invalid data type for "value" (must be string)' });
            }

            const result = await this.stringService.analyzeString(stringValue);
            res.status(201).json(result);
        } catch (error) {
            if (error.message === 'String already exists') {
                res.status(409).json({ error: 'String already exists in the system' });
            } else {
                res.status(500).json({ error: error.message });
            }
        }
    }

    async getString(req, res) {
        try {
            const stringValue = req.params.string_value;
            const result = await this.stringService.findStringByValue(stringValue);
            if (result) {
                res.status(200).json(result);
            } else {
                res.status(404).json({ error: 'String does not exist in the system' });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async getAllStrings(req, res) {
        try {
            const filters = req.query;
            
            if (filters.is_palindrome && !['true', 'false'].includes(filters.is_palindrome)) {
                return res.status(400).json({ error: 'Invalid value for is_palindrome (must be true or false)' });
            }
            
            if ((filters.min_length && isNaN(filters.min_length)) || 
                (filters.max_length && isNaN(filters.max_length)) ||
                (filters.word_count && isNaN(filters.word_count))) {
                return res.status(400).json({ error: 'Invalid numeric parameter' });
            }

            const result = await this.stringService.findAllStrings(filters);
            res.status(200).json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async filterByNaturalLanguage(req, res) {
        try {
            const query = req.query.query;
            
            if (!query) {
                return res.status(400).json({ error: 'Query parameter "query" is required' });
            }

            const result = await this.stringService.filterByNaturalLanguage(query);
            res.status(200).json(result);
        } catch (error) {
            if (error.message === 'Unable to parse natural language query') {
                res.status(400).json({ error: error.message });
            } else {
                res.status(500).json({ error: error.message });
            }
        }
    }

    async deleteString(req, res) {
        try {
            const stringValue = req.params.string_value;
            const result = await this.stringService.deleteString(stringValue);
            if (result) {
                res.status(204).send();
            } else {
                res.status(404).json({ error: 'String does not exist in the system' });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}