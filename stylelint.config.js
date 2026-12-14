// Stylelint проверяет CSS: опечатки в свойствах, дубли, неверные значения и единый стиль
export default {
  extends: ['stylelint-config-standard'],
  rules: {
    // Классы по БЭМ: block__element--modifier
    'selector-class-pattern': [
      '^[a-z][a-z0-9-]*(__[a-z0-9-]+)?(--[a-z0-9-]+)?$',
      { message: 'Имя класса по БЭМ: block__element--modifier' },
    ],
  },
};
