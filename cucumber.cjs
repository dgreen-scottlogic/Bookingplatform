module.exports = {
    default: {
        paths: ['tests/helpers/'],
        requireModule: ['tsx/cjs'],
        require: ['tests/helpers/hooks.ts', 'tests/helpers/login-bdd.steps.ts'],
        format: ['html:cucumber-report.html']
    }
}