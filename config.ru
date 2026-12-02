require "json"
require "rack"

run lambda { |env|
  request = Rack::Request.new(env)
  status, body = if request.get? && request.path_info == "/health"
    [200, { status: "ok" }]
  elsif request.get? && request.path_info == "/api/echo"
    message = request.params["message"]
    if message.is_a?(String) && !message.empty?
      [200, { message: message, instance: ENV["FIXTURE_MESSAGE"] }]
    else
      [400, { error: "Provide a message." }]
    end
  else
    [404, { error: "Page not found." }]
  end
  [status, { "content-type" => "application/json" }, [JSON.generate(body)]]
}
