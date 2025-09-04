using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Rexsport.Domain.Interfaces;
using Rexsport.Infrastructure.Data;
using Rexsport.Infrastructure.Repositories;

namespace Rexsport.Infrastructure.Extensions {
	public static class ServiceContainer {
		public static IServiceCollection AddInfrastructureServices(this IServiceCollection services, IConfiguration configuration) {
			// Add DbContext with SQL Server provider
			services.AddDbContext<AppDbContext>(options =>
				options.UseSqlServer(configuration.GetConnectionString("DefaultConnection")));

			// DI
			services.AddScoped<IUnitOfWork, UnitOfWork>();

			return services;
		}
	}
}
