using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace accessify_ai.Crawler
{
    public class CrawlerEngine
    {
        HttpClient _httpClient;
        public CrawlerEngine(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        
    }
}