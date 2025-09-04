using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using Rexsport.Application.Extensions;
using Rexsport.Application.Options;
using Rexsport.Infrastructure.Extensions;
using System.Text;

public class Program {
	private static void Main(string[] args) {
		var builder = WebApplication.CreateBuilder(args);

		// Add services to the container.

		builder.Services.AddControllers().AddJsonOptions(options => {
			options.JsonSerializerOptions.PropertyNameCaseInsensitive = true;
		});
		// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
		builder.Services.AddEndpointsApiExplorer();
		builder.Services.AddSwaggerGen(options => {
			options.SwaggerDoc("v1", new OpenApiInfo { Title = "Rexsport API", Version = "v1" });

			options.AddSecurityDefinition(name: "Bearer", securityScheme: new OpenApiSecurityScheme {
				Name = "Authorization",
				Description = "Enter 'Bearer' [space] and then your valid token.",
				In = ParameterLocation.Header,
				Type = SecuritySchemeType.Http,
				Scheme = "bearer"
			});

			options.AddSecurityRequirement(new OpenApiSecurityRequirement {
				{
					new OpenApiSecurityScheme {
						Reference = new OpenApiReference {
							Type = ReferenceType.SecurityScheme,
							Id = "Bearer"
						}
					},
					new List<string>()
				},
			});
		});

		builder.Services.AddApplicationServices();
		builder.Services.AddInfrastructureServices(builder.Configuration);

		builder.Services.AddCors(options => {
			options.AddPolicy("AllowSpecificOrigins",
				builder => builder.WithOrigins("https://localhost:3000", "http://localhost:3000")
								  .AllowAnyHeader()
								  .AllowAnyMethod()
								  .AllowCredentials());
		});

		builder.Services.Configure<JwtOptions>(builder.Configuration.GetSection("Jwt"));

		builder.Services.AddHttpContextAccessor();

		builder.Services.AddAuthentication(options => {
			options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
			options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
			options.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;
		}).AddJwtBearer(options => {
			options.SaveToken = false;
			options.TokenValidationParameters = new TokenValidationParameters {
				ValidateIssuer = true,
				ValidateAudience = true,
				ValidateLifetime = true,
				ValidateIssuerSigningKey = true,
				ValidIssuer = builder.Configuration["Jwt:Issuer"],
				ValidAudience = builder.Configuration["Jwt:Audience"],
				IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!)),
				ClockSkew = TimeSpan.Zero
			};
			
			options.Events = new JwtBearerEvents {
				OnMessageReceived = context => {
					context.Request.Cookies.TryGetValue("accessToken", out var accessToken);
					if(!string.IsNullOrEmpty(accessToken)) {
						context.Token = accessToken;
					}
					return Task.CompletedTask;
				}
			};
		});

		var app = builder.Build();

		// Configure the HTTP request pipeline.
		if (app.Environment.IsDevelopment()) {
			app.UseSwagger();
			app.UseSwaggerUI();
		}

		app.UseHttpsRedirection();

		app.UseCors("AllowSpecificOrigins");

		app.UseAuthentication();

		app.UseAuthorization();

		app.MapControllers();

		app.Run();
	}
}