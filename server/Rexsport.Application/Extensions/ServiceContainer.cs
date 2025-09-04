using Microsoft.Extensions.DependencyInjection;
using Rexsport.Application.Interfaces;
using Rexsport.Application.Services;

namespace Rexsport.Application.Extensions {
	public static class ServiceContainer {
		public static IServiceCollection AddApplicationServices(this IServiceCollection services) {
			services.AddScoped<IProductService, ProductService>();
			services.AddScoped<IAuthService, AuthService>();
			services.AddScoped<IJwtHandler, JwtHandler>();
			services.AddScoped<ICartService, CartService>();
			services.AddScoped<IOrderService, OrderService>();
			services.AddScoped<IUserService, UserService>();

			return services;
		}
	}
}
