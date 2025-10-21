import crypto from 'crypto';

export class StringService {
    constructor(stringModel) {
        this.stringModel = stringModel;
    }

    async analyzeString(value) {
        const sha256Hash = this.generateSHA256(value);
        const existingString = await this.stringModel.findOne({ id: sha256Hash });
        if (existingString) {
            throw new Error('String already exists');
        }

        const properties = {
            length: value.length,
            is_palindrome: this.isPalindrome(value),
            unique_characters: this.getUniqueCharacterCount(value),
            word_count: this.getWordCount(value),
            sha256_hash: sha256Hash,
            character_frequency_map: this.getCharacterFrequency(value)
        };


        const savedString = await this.stringModel.create({
            id: sha256Hash,
            value: value,
            properties: properties,
            created_at: new Date()
        });

        return this.formatResponse(savedString);
    }

    async findStringByValue(stringValue) {
        const string = await this.stringModel.findOne({ value: stringValue });
        return string ? this.formatResponse(string) : null;
    }

    async findAllStrings(filters = {}) {
        const query = {};
        
        if (filters.is_palindrome !== undefined) {
            query['properties.is_palindrome'] = filters.is_palindrome === 'true';
        }
        if (filters.min_length) {
            query['properties.length'] = { ...query['properties.length'], $gte: parseInt(filters.min_length) };
        }
        if (filters.max_length) {
            query['properties.length'] = { ...query['properties.length'], $lte: parseInt(filters.max_length) };
        }
        if (filters.word_count) {
            query['properties.word_count'] = parseInt(filters.word_count);
        }
        if (filters.contains_character) {
            const char = filters.contains_character;
            query[`properties.character_frequency_map.${char}`] = { $exists: true, $gte: 1 };
        }

        const strings = await this.stringModel.find(query).sort({ created_at: -1 });
        
        return {
            data: strings.map(str => this.formatResponse(str)),
            count: strings.length,
            filters_applied: filters
        };
    }

    async filterByNaturalLanguage(query) {
        const parsedFilters = this.parseNaturalLanguage(query);
        
        if (!parsedFilters || Object.keys(parsedFilters).length === 0) {
            throw new Error('Unable to parse natural language query');
        }

        const result = await this.findAllStrings(parsedFilters);
        
        return {
            ...result,
            interpreted_query: {
                original: query,
                parsed_filters: parsedFilters
            }
        };
    }

    async deleteString(stringValue) {
        const result = await this.stringModel.deleteOne({ value: stringValue });
        return result.deletedCount > 0;
    }

    generateSHA256(value) {
        return crypto.createHash('sha256').update(value).digest('hex');
    }

    isPalindrome(value) {
        const cleaned = value.replace(/[^a-zA-Z0-9]/g, '').toLowerCase(); 
        return cleaned === cleaned.split('').reverse().join('');
    }

    getUniqueCharacterCount(value) {
        return new Set(value).size;
    }

    getWordCount(value) {
        return value.trim() ? value.trim().split(/\s+/).length : 0;
    }

    getCharacterFrequency(value) {
        const frequency = new Map();
        for (const char of value) {
            frequency.set(char, (frequency.get(char) || 0) + 1);
        }
        return Object.fromEntries(frequency);
    }

    parseNaturalLanguage(query) {
        const lowerQuery = query.toLowerCase();
        const filters = {};

        if (lowerQuery.includes('palindrom')) {
            filters.is_palindrome = true;
        }

        if (lowerQuery.includes('single word') || lowerQuery.includes('one word')) {
            filters.word_count = 1;
        } else if (lowerQuery.match(/\b(\d+)\s+word/)) {
            const match = lowerQuery.match(/\b(\d+)\s+word/);
            filters.word_count = parseInt(match[1]);
        }

        const longerMatch = lowerQuery.match(/longer than\s+(\d+)/);
        const shorterMatch = lowerQuery.match(/shorter than\s+(\d+)/);
        if (longerMatch) {
            filters.min_length = parseInt(longerMatch[1]) + 1;
        }
        if (shorterMatch) {
            filters.max_length = parseInt(shorterMatch[1]) - 1;
        }

        const charMatch = lowerQuery.match(/contain[s]?.*?[‘'"]?([a-zA-Z])[’'"]?/);
        if (charMatch) {
            filters.contains_character = charMatch[1].toLowerCase();
        }

        return filters;
    }

    formatResponse(stringDoc) {
        return {
            id: stringDoc.id,
            value: stringDoc.value,
            properties: stringDoc.properties,
            created_at: stringDoc.created_at
        };
    }
}

export default StringService;