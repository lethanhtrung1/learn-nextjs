using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Rexsport.Application.Dto.Requests.Product;
using Rexsport.Application.Interfaces;

namespace Rexsport.WebApi.Controllers {
	[Route("api/product")]
	[ApiController]
	public class ProductController : ControllerBase {
		private readonly IProductService _productService;
		public ProductController(IProductService productService) {
			_productService = productService;
		}

		[HttpGet("{id}")]
		public async Task<IActionResult> GetById(string id) {
			var result = await _productService.GetProductByIdAsync(id);
			if (result.Success) {
				return Ok(result);
			}
			return NotFound(result);
		}

		[HttpGet]
		public async Task<IActionResult> GetPaging([FromQuery] int pageIndex = 1, [FromQuery] int pageSize = 10) {
			var result = await _productService.GetProductsAsync(pageIndex, pageSize);
			if (result.Success) {
				return Ok(result);
			}
			return BadRequest(result);
		}

		[HttpPost]
		[Authorize]
		public async Task<IActionResult> Create([FromBody] CreateProductRequest request) {
			if (request == null) {
				return BadRequest("Request body is null");
			}
			var result = await _productService.CreateProductAsync(request);
			if (result.Success) {
				return CreatedAtAction(nameof(GetById), new { id = result.Data?.Id }, result);
			}
			return BadRequest(result);
		}

		[HttpPut("{id}")]
		[Authorize]
		public async Task<IActionResult> Update(string id, [FromBody] UpdateProductRequest request) {
			if (request == null) {
				return BadRequest("Request body is null");
			}
			var result = await _productService.UpdateProductAsync(id, request);
			if (result.Success) {
				return Ok(result);
			}
			return NotFound(result);
		}

		[HttpDelete("{id}")]
		[Authorize]
		public async Task<IActionResult> Delete(string id) {
			var result = await _productService.DeleteProductAsync(id);
			if (result.Success) {
				return Ok(result);
			}
			return NotFound(result);
		}

		[HttpGet("all")]
		public async Task<IActionResult> GetAll() {
			var result = await _productService.GetAllProductsAsync();
			if (result.Success) {
				return Ok(result);
			}
			return BadRequest(result);
		}
	}
}
