const cds = require('@sap/cds')

const { GET, POST,PUT,DELETE, expect, defaults } = cds.test (__dirname+'/..')
// defaults.auth = { username: 'alice', password: '' }

describe('CatalogService OData APIs', () => {

  it('serves CatalogService.Books', async () => {
    const { data } = await GET `/odata/v4/catalog/Books ${{ params: { $select: 'ID,title' } }}`
    expect(data.value).to.containSubset([
      {"ID":1,"title":"Wuthering Heights"},  
    ])
  })

  it('serves CatalogService.Books All Records', async () => {
    const { data,status } = await GET `/odata/v4/catalog/Books`
    expect(status).to.equal(200)
  })
  it('serves CatalogService.Books POST', async () => {
    const { data,status } = await POST `/odata/v4/catalog/Books ${{"ID":6,"title":"Wuthering Waves"}}`
    expect(status).to.equal(201)
  })
  it('serves CatalogService.Books DELETE', async () => {
    const { data,status } = await DELETE `/odata/v4/catalog/Books(6)`
    expect(status).to.equal(204)
  })
  it('serves CatalogService.Books PUT', async () => {
    const { data,status } = await PUT `/odata/v4/catalog/Books(6) ${{"title":"Wuthering Heights"}}`
    expect(status).to.equal(201)
  })

})
