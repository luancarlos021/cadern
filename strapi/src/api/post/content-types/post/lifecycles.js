console.log("TESTE")
const slugify = require('slugify');

module.exports = {
  beforeCreate(event) {
    console.log("-> [DEBUG] Lifecycle beforeCreate acionado!");
    console.log("-> [DEBUG] Dados recebidos:", JSON.stringify(event.params.data));

    if (event.params.data.title && !event.params.data.slug) {
      event.params.data.slug = slugify(event.params.data.title, {
        lower: true,
        strict: true,
      });
    }
  },
  beforeUpdate(event) {
    console.log("-> [DEBUG] Lifecycle beforeUpdate acionado!");
    console.log("-> [DEBUG] Dados recebidos:", JSON.stringify(event.params.data));

    if (event.params.data.title && !event.params.data.slug) {
      event.params.data.slug = slugify(event.params.data.title, {
        lower: true,
        strict: true,
      });
    }
  },
};
