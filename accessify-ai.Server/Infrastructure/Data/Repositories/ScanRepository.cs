using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using accessify_ai.Infrastructure.Data;
using accessify_ai.Server.Domain.DTOs;
using accessify_ai.Server.Domain.Entities;
using accessify_ai.Server.Infrastructure.Data.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace accessify_ai.Server.Infrastructure.Data.Repositories
{
    public class ScanRepository : IScanRepository
    {
        private readonly ServerDbContext _dbContext;

        public ScanRepository(ServerDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task CreatePolishedScanResult(PolishedScanResult polishedScanResult, Scan scan)
        {
            _dbContext.PolishedScanResults.Add(polishedScanResult);
            scan.PolishedScanResult = polishedScanResult;
        }

        public void InsertPolishedScanResult(PolishedScanResult polishedScanResult, Scan scan)
        {
            scan.PolishedScanResult = polishedScanResult;
        }

        public void InsertAxeResultsIntoScanResult(PolishedScanResult polishedScanResult, AxeResultDto axeResult)
        {
            polishedScanResult.AxeResults.Add(axeResult);
        }

        public async Task CreateScan(Scan scan)
        {
            _dbContext.Scans.Add(scan);
        }

        public async Task<Scan?> GetScanById(Guid scanId)
        {
            return await _dbContext.Scans
                .Include(s => s.UserWebsite)
                .Include(s => s.PolishedScanResult)
                    .ThenInclude(psr => psr.AxeResults)
                        .ThenInclude(ar => ar.Violations)
                            .ThenInclude(v => v.Nodes)
                .FirstOrDefaultAsync(s => s.Id == scanId);
        }

        public async Task<PolishedScanResult?> GetScanResultById(string psrId)
        {
            return await _dbContext.PolishedScanResults
                .FirstOrDefaultAsync(psr => psr.Id == psrId);
        }
    }
}