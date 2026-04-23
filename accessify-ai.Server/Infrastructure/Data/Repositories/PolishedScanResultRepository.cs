using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using accessify_ai.Infrastructure.Data;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;

namespace accessify_ai.Server.Infrastructure.Data.Repositories
{
    public class ScanRepository : IScanRepository
    {

        private readonly ServerDbContext _db;

        public ScanRepository(ServerDbContext db)
        {
            _db = db;
        }
        public async Task CreatePolishedScanResult(PolishedScanResult polishedScanResult, Scan scan)
        {
            _db.Add(polishedScanResult);

            scan.PolishedScanResult = polishedScanResult;
        }

        public async Task GetScan(Scan scan)
        {

        }
    }
}