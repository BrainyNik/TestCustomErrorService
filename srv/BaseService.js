const cds = require("@sap/cds");
const { normalizeError } = require("@yourorg/error-service");

class BaseService extends cds.Service {

  async dispatch(req) {
    try {
        
      return await super._dispatch(req);
    } catch (err) {
        console.log("Dispatch")
      const normalized = normalizeError({
        err,
        module: this.name,
        req
      });

      await normalized.logError({
        cds,
        tableName: "ERRORLOGS"
      });

      req.error(normalized.toCdsError());
    }
  }
}

module.exports = BaseService;
