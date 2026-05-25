import { Subject } from '../types';

export const MOCK_SUBJECTS: Subject[] = [
    {
        id: 1,
        code: 'BSCS01',
        name: 'BS Computer Science',
        department: 'CS1',
        description: 'An study of Computer Programmer',
        createdAt: new Date().toISOString(),
    },
    {
        id: 2,
        code: 'BSCS02',
        name: 'BS Computer Science',
        department: 'CS2',
        description: 'An study of Computer Programmer',
        createdAt: new Date().toISOString(),
    },
    {
        id: 3,
        code: 'BSCS03',
        name: 'BS Computer Science',
        department: 'CS3',
        description: 'An study of Computer Programmer',
        createdAt: new Date().toISOString(),
    },
];
